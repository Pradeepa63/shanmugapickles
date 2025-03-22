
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
