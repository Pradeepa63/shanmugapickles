
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { UserIcon, Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type UserData = {
  id: string;
  username: string;
  email: string;
  is_admin: boolean;
};

type UsersManagerProps = {
  users: UserData[];
  loading: boolean;
  fetchUsers: () => Promise<void>;
};

const UsersManager = ({ users, loading, fetchUsers }: UsersManagerProps) => {
  const { toast } = useToast();

  const toggleUserRole = async (userId: string, currentIsAdmin: boolean) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_admin: !currentIsAdmin })
        .eq('id', userId);
        
      if (error) throw error;
      
      await fetchUsers();
      
      toast({
        title: "Role updated",
        description: `User is now ${!currentIsAdmin ? 'an admin' : 'a regular user'}`,
      });
    } catch (error) {
      console.error("Error updating user role:", error);
      toast({
        title: "Error",
        description: "Failed to update user role",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <h1 className="heading-lg text-pickle-800 mb-6">Manage Users</h1>
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <UserIcon className="h-4 w-4 mr-2 text-pickle-400" />
                      {user.username}
                    </div>
                  </TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.is_admin 
                        ? 'bg-accent text-pickle-900' 
                        : 'bg-cream-200 text-pickle-700'
                    }`}>
                      {user.is_admin ? 'admin' : 'user'}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <button
                      onClick={() => toggleUserRole(user.id, user.is_admin)}
                      className="text-pickle-600 hover:text-pickle-800 font-medium text-sm"
                    >
                      {user.is_admin ? 'Make User' : 'Make Admin'}
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
};

export default UsersManager;
