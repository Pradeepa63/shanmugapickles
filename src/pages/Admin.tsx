
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User as UserIcon, Shield } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type UserData = {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
};

const Admin = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Join profiles with user_roles
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          id,
          username,
          user_roles!inner (
            role
          )
        `);
        
      if (error) throw error;
      
      // Get emails from auth.users (we need to fetch this separately through the auth API)
      const { data: authData, error: authError } = await supabase.auth.admin.listUsers();
      
      if (authError) throw authError;
      
      // Combine the data
      const combinedData = data.map(profile => {
        const authUser = authData.users.find(u => u.id === profile.id);
        return {
          id: profile.id,
          username: profile.username,
          email: authUser?.email || 'Unknown',
          role: profile.user_roles.role
        };
      });
      
      setUsers(combinedData);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast({
        title: "Error",
        description: "Failed to load users",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleUserRole = async (userId: string, currentRole: 'user' | 'admin') => {
    try {
      const newRole = currentRole === 'admin' ? 'user' : 'admin';
      
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);
        
      if (error) throw error;
      
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      
      toast({
        title: "Role updated",
        description: `User is now a ${newRole}`,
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

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="heading-lg text-pickle-800 mb-4">Access Denied</h1>
            <p className="text-pickle-600">You do not have permission to view this page.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-8">Admin Dashboard</h1>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="heading-sm text-pickle-700 mb-6">Manage Users</h2>
            
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-pickle-100">
                      <th className="px-4 py-3 text-left text-sm font-medium text-pickle-700">Username</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-pickle-700">Email</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-pickle-700">Role</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-pickle-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-pickle-100 hover:bg-pickle-50">
                        <td className="px-4 py-4 text-sm text-pickle-900">
                          <div className="flex items-center">
                            <UserIcon className="h-4 w-4 mr-2 text-pickle-400" />
                            {user.username}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-pickle-900">{user.email}</td>
                        <td className="px-4 py-4 text-sm">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            user.role === 'admin' 
                              ? 'bg-accent text-pickle-900' 
                              : 'bg-cream-200 text-pickle-700'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-right">
                          <button
                            onClick={() => toggleUserRole(user.id, user.role)}
                            className="text-pickle-600 hover:text-pickle-800 font-medium text-sm"
                          >
                            {user.role === 'admin' ? 'Make User' : 'Make Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Admin;
