import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ContactFormInput, ChatbotInput, Submission } from '../backend';

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ContactFormInput) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitContactForm(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactFormSubmissions'] });
      queryClient.invalidateQueries({ queryKey: ['contactFormSubmissionsHidden'] });
    },
  });
}

export function useSubmitChatbotEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: ChatbotInput) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitChatbotEntry(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactFormSubmissions'] });
      queryClient.invalidateQueries({ queryKey: ['contactFormSubmissionsHidden'] });
    },
  });
}

export function useGetContactFormSubmissionsWithInvite(inviteCode: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Submission[]>({
    queryKey: ['contactFormSubmissions', inviteCode],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      if (!inviteCode) throw new Error('Invite code is required');
      return actor.getContactFormSubmissions(inviteCode);
    },
    enabled: !!actor && !actorFetching && !!inviteCode,
    retry: false,
  });
}

export function useGetContactFormSubmissionsForHiddenView(enabled: boolean = true) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Submission[]>({
    queryKey: ['contactFormSubmissionsHidden'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getContactFormSubmissionsForHiddenView();
    },
    enabled: !!actor && !actorFetching && enabled,
    retry: false,
  });
}
