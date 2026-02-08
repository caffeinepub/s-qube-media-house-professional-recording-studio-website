import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetContactFormSubmissionsForHiddenView } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, AlertCircle, Lock, LogOut } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ADMIN_PASSWORD = 'sqube2025admin';

export function SecureAdminPage() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordAuth, setPasswordAuth] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const isAuthenticated = !!identity || passwordAuth;
  const isLoggingIn = loginStatus === 'logging-in';

  // Only fetch submissions after authentication
  const { data: submissions, isLoading, error } = useGetContactFormSubmissionsForHiddenView(isAuthenticated);

  useEffect(() => {
    const savedAuth = sessionStorage.getItem('sqube_admin_auth');
    if (savedAuth === 'true') {
      setPasswordAuth(true);
    }
  }, []);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setPasswordAuth(true);
      setPasswordError(false);
      sessionStorage.setItem('sqube_admin_auth', 'true');
    } else {
      setPasswordError(true);
    }
  };

  const handleLogout = async () => {
    if (identity) {
      await clear();
    }
    if (passwordAuth) {
      setPasswordAuth(false);
      sessionStorage.removeItem('sqube_admin_auth');
    }
    setPasswordInput('');
    setPasswordError(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-2">
              <Lock className="h-6 w-6 text-primary" />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Admin Access
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Authenticate using Internet Identity or enter the admin password
                </p>
              </div>

              <Button
                onClick={login}
                disabled={isLoggingIn}
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Logging in...
                  </>
                ) : (
                  'Login with Internet Identity'
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Admin Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter admin password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError(false);
                    }}
                    className={passwordError ? 'border-destructive' : ''}
                  />
                  {passwordError && (
                    <p className="text-sm text-destructive">Incorrect password. Please try again.</p>
                  )}
                </div>
                <Button type="submit" variant="outline" className="w-full">
                  Login with Password
                </Button>
              </form>
            </div>

            {loginStatus === 'loginError' && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Login failed. Please try again.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-center text-destructive">Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Unable to load submissions. You may not have the required permissions.
              </AlertDescription>
            </Alert>
            <Button onClick={handleLogout} variant="outline" className="w-full mt-4">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const sortedSubmissions = [...(submissions || [])].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Contact Form Submissions
                </CardTitle>
                <p className="text-muted-foreground mt-2">
                  Total submissions: {submissions?.length || 0}
                </p>
              </div>
              <Button onClick={handleLogout} variant="outline" size="sm">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {submissions && submissions.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedSubmissions.map((submission, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Badge variant={submission.source === 'chatbot' ? 'secondary' : 'default'}>
                            {submission.source === 'chatbot' ? '💬 Chat' : '📝 Form'}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{submission.name}</TableCell>
                        <TableCell>{submission.email}</TableCell>
                        <TableCell>{submission.phone || 'N/A'}</TableCell>
                        <TableCell className="max-w-md">
                          {submission.source === 'chatbot' ? (
                            <details className="cursor-pointer">
                              <summary className="text-sm text-muted-foreground hover:text-foreground">
                                View conversation
                              </summary>
                              <div className="mt-2 text-xs whitespace-pre-wrap bg-muted p-2 rounded">
                                {submission.conversationSummary || 'No conversation data'}
                              </div>
                            </details>
                          ) : (
                            <span className="text-sm">{submission.message || 'No message'}</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(Number(submission.timestamp / BigInt(1000000))).toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No submissions yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
