
import { supabase } from "../integrations/supabase/client";
import { toast } from "sonner";

export const handleLogout = async (navigate: any) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      throw error;
    }
    
    // Redirect to auth page after successful logout
    navigate("/auth");
    toast.success("Logged out successfully");
  } catch (error) {
    console.error("Error signing out:", error);
    toast.error("Failed to log out");
  }
};

export const signInWithGoogle = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth`,
      },
    });
    
    if (error) {
      throw error;
    }
    
    return { data, error: null };
  } catch (error) {
    console.error("Error signing in with Google:", error);
    return { data: null, error };
  }
};
