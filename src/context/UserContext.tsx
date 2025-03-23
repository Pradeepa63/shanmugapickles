
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

type User = {
  access_token: any;
  id: string;
  email?: string;
} | null;

type UserProfile = {
  id: string;
  username: string;
  is_admin: boolean;
  avatar_url: string | null;
} | null;

// Add these types to work with the tables directly
// This is a temporary solution until the types.ts file is regenerated
type OrderData = {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  payment_method: string;
  payment_id: string | null;
  order_total: number;
  status: string;
  created_at: string;
};

type OrderItemData = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  created_at: string;
};

// Add this to the global namespace to make it available throughout the app
declare global {
  interface Window {
    Razorpay: any;
    OrderData: OrderData;
    OrderItemData: OrderItemData;
  }
}

type UserContextType = {
  user: User;
  profile: UserProfile;
  isAdmin: boolean;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(null);
  const [profile, setProfile] = useState<UserProfile>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setUser(data.session.user);
        sessionStorage.setItem("user", JSON.stringify(data.session.user));
        fetchUserProfile(data.session.user.id);
      }
    });
  
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        sessionStorage.setItem("user", JSON.stringify(session.user));
        fetchUserProfile(session.user.id);
      } else {
        setUser(null);
        setProfile(null);
        sessionStorage.removeItem("user");
      }
    });
  
    return () => listener.subscription.unsubscribe();
  }, []);
  

  const fetchUserProfile = async (userId: string) => {
    setIsLoading(true);

    try {
    
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError) throw profileError;
      console.log("Profile data fetched:", profileData);
      setProfile(profileData);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchUserProfile(user.id);
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      sessionStorage.removeItem("user");
      console.log("User signed out successfully");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };
  

  return (
    <UserContext.Provider
      value={{
        user,
        profile,
        isAdmin: profile?.is_admin || false,
        isLoading,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

// Export these types for use in other components
export type { OrderData, OrderItemData };
