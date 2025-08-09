
import { cookies } from 'next/headers';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

async function getUserInfo(accessToken: string) {
  try {
    const response = await fetch('https://mtx-tech.vercel.app/api/oauth/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user info');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default async function AdminPage() {
  const cookieStore = cookies();
  const accessToken = cookieStore.get('mx_access_token')?.value;

  if (!accessToken) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="mb-4">You are not logged in.</p>
        <Button asChild>
          <Link href="/admin/login">Go to Login</Link>
        </Button>
      </div>
    );
  }

  const userInfo = await getUserInfo(accessToken);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
            <Button asChild>
              <Link href="/api/logout">Logout</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {userInfo ? (
            <Card>
              <CardHeader>
                <CardTitle>Welcome, {userInfo.name}!</CardTitle>
                <CardDescription>
                  Here is your information from Matrix.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Property</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">Name</TableCell>
                      <TableCell>{userInfo.name}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Email</TableCell>
                      <TableCell>{userInfo.email}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">Email Verified</TableCell>
                      <TableCell>{userInfo.email_verified ? 'Yes' : 'No'}</TableCell>
                    </TableRow>
                     <TableRow>
                      <TableCell className="font-medium">Matrix User ID</TableCell>
                      <TableCell>{userInfo.sub}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ) : (
            <p>Could not fetch user information.</p>
          )}
        </div>
      </main>
    </div>
  );
}
