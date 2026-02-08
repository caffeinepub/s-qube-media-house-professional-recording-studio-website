import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import InviteLinksModule "invite-links/invite-links-module";

actor {
  include MixinStorage();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type ContactFormInput = {
    name : Text;
    email : Text;
    phone : Text;
    message : ?Text;
  };

  public type ChatbotInput = {
    name : Text;
    email : Text;
    conversationSummary : Text;
  };

  public type ContactFormEntry = {
    form : ContactFormInput;
    timestamp : Int;
  };

  // Unified submission type containing both form and chatbot data
  public type Submission = {
    name : Text;
    email : Text;
    phone : Text;
    message : ?Text; // Optional for chatbot data
    conversationSummary : ?Text; // Optional for form data
    timestamp : Int;
    source : Source;
  };

  public type Source = {
    #form;
    #chatbot;
  };

  public type UserProfile = {
    name : Text;
  };

  let submissions = Map.empty<Nat, Submission>();
  var nextId = 0;

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Invite-based access control
  let inviteLinksState = InviteLinksModule.initState();

  // User Profile Management Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Submit a contact form entry (public access - any visitor can submit)
  public shared ({ caller }) func submitContactForm(input : ContactFormInput) : async () {
    if (input.name.isEmpty() or input.email.isEmpty() or input.phone.isEmpty()) {
      Runtime.trap("Name, email, and phone are required fields");
    };

    let submission : Submission = {
      name = input.name;
      email = input.email;
      phone = input.phone;
      message = input.message;
      conversationSummary = null;
      timestamp = Time.now();
      source = #form;
    };
    submissions.add(nextId, submission);
    nextId += 1;
  };

  // Submit a chatbot entry using the same system as the contact form (public access)
  public shared ({ caller }) func submitChatbotEntry(input : ChatbotInput) : async () {
    if (input.name.isEmpty() or input.email.isEmpty()) {
      Runtime.trap("Name and email are required fields");
    };

    let submission : Submission = {
      name = input.name;
      email = input.email;
      phone = "";
      message = null;
      conversationSummary = ?input.conversationSummary;
      timestamp = Time.now();
      source = #chatbot;
    };
    submissions.add(nextId, submission);
    nextId += 1;
  };

  // Internal function to check if invite code is valid
  func _isValidInvite(inviteCode : Text) : Bool {
    let rsvp = inviteLinksState.rsvps.get(inviteCode);
    switch (rsvp) {
      case (?entry) { entry.attending };
      case (null) { false };
    };
  };

  // Get all submissions for authorized users (requires valid invite code)
  public query ({ caller }) func getContactFormSubmissions(inviteCode : Text) : async [Submission] {
    if (not _isValidInvite(inviteCode)) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };
    submissions.values().toArray();
  };

  // Get page size information (requires valid invite code)
  public query ({ caller }) func getContactFormSubmissionsPageSize(inviteCode : Text) : async ?{
    pageSize : Nat;
    lastPage : Nat;
  } {
    if (not _isValidInvite(inviteCode)) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };

    let PAGE_SIZE = 5;
    let totalEntries = submissions.size();
    if (totalEntries == 0) {
      return ?{ pageSize = PAGE_SIZE; lastPage = 0 };
    };
    ?{ pageSize = PAGE_SIZE; lastPage = (totalEntries - 1) / PAGE_SIZE : Nat };
  };

  // Get submissions page (requires valid invite code)
  public query ({ caller }) func getContactFormSubmissionsPage(pageNum : Nat, inviteCode : Text) : async [Submission] {
    if (not _isValidInvite(inviteCode)) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };

    let PAGE_SIZE = 5;
    let totalEntries = submissions.size();
    if (totalEntries == 0) {
      return [];
    };

    let entriesArray = submissions.values().toArray();
    let startIndex = pageNum * PAGE_SIZE;
    let endIndex = Nat.min(startIndex + PAGE_SIZE, totalEntries);

    if (startIndex >= totalEntries) {
      return [];
    };

    entriesArray.sliceToArray(startIndex, endIndex);
  };

  // Get all submissions for the admin page (public access for hidden view)
  public query ({ caller }) func getContactFormSubmissionsForHiddenView() : async [Submission] {
    submissions.values().toArray();
  };

  // Get all RSVPs (admin only)
  public query ({ caller }) func getAllRSVPs() : async [InviteLinksModule.RSVP] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access RSVPs");
    };
    InviteLinksModule.getAllRSVPs(inviteLinksState);
  };

  // Get all invite codes (admin only)
  public query ({ caller }) func getInviteCodes() : async [InviteLinksModule.InviteCode] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access invite codes");
    };
    InviteLinksModule.getInviteCodes(inviteLinksState);
  };

  // Generate invite code (admin only)
  public shared ({ caller }) func generateInviteCode() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can generate invite codes");
    };
    let code = "dummy";
    InviteLinksModule.generateInviteCode(inviteLinksState, code);
    code;
  };

  // Submit RSVP (public access for invite link system)
  public shared func submitRSVP(name : Text, attending : Bool, inviteCode : Text) : async () {
    InviteLinksModule.submitRSVP(inviteLinksState, name, attending, inviteCode);
  };
};
