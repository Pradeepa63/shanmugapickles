
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User, KeyRound } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const Auth = () => {
  const [type, setType] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const { toast } = useToast();
  const { refreshProfile } = useUser();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw new Error(error.message);
      }

      toast({
        title: "Login successful",
        description: "You have successfully logged in.",
      });

      await refreshProfile();
      navigate("/");
    } catch (error: any) {
      toast({
        title: "Login failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.user) {
        await supabase
          .from("profiles")
          .insert([{ id: data.user.id, username: username, email: email }]);
      }

      toast({
        title: "Registration successful",
        description: "Please check your email to verify your account.",
      });
      setType("login");
    } catch (error: any) {
      toast({
        title: "Registration failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth`,
      });

      if (error) {
        throw new Error(error.message);
      }

      setResetEmailSent(true);
      toast({
        title: "Reset email sent",
        description: "Please check your email to reset your password.",
      });
    } catch (error: any) {
      toast({
        title: "Failed to send reset email",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get("access_token");

      if (!token) {
        throw new Error("Invalid reset link.");
      }

      // Fix: Update the user's password correctly without using access_token property
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        throw new Error(error.message);
      }

      toast({
        title: "Password updated",
        description: "Your password has been successfully updated.",
      });
      navigate("/auth");
    } catch (error: any) {
      toast({
        title: "Failed to update password",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const renderAuthForms = () => (
    <Tabs defaultValue="login" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="login" onClick={() => setType("login")}>
          Login
        </TabsTrigger>
        <TabsTrigger value="register" onClick={() => setType("register")}>
          Register
        </TabsTrigger>
      </TabsList>
      <Separator className="my-4" />
      <TabsContent value="login" className="space-y-4">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button disabled={loading} className="w-full">
            {loading ? "Logging in..." : "Login"}
          </Button>
          <Link
            to="#"
            onClick={() => setType("forgot-password")}
            className="text-sm text-blue-500 hover:underline block text-center"
          >
            Forgot password?
          </Link>
        </form>
      </TabsContent>
      <TabsContent value="register">
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              placeholder="Enter your username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button disabled={loading} className="w-full">
            {loading ? "Registering..." : "Register"}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );

  const renderForgotPasswordForm = () => (
    <div className="w-[400px]">
      <h2 className="text-2xl font-semibold mb-4">Forgot Password</h2>
      {resetEmailSent ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please check your email to reset your password.
          </AlertDescription>
        </Alert>
      ) : (
        <form onSubmit={handleForgotPassword} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <Button disabled={loading} className="w-full">
            {loading ? "Sending reset email..." : "Send Reset Email"}
          </Button>
          <Link
            to="#"
            onClick={() => setType("login")}
            className="text-sm text-blue-500 hover:underline block text-center"
          >
            Back to login
          </Link>
        </form>
      )}
    </div>
  );

  const renderUpdatePasswordForm = () => (
    <div className="w-[400px]">
      <h2 className="text-2xl font-semibold mb-4">Update Password</h2>
      <form onSubmit={handleUpdatePassword} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="password">New Password</Label>
          <Input
            id="password"
            placeholder="Enter your new password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <Button disabled={loading} className="w-full">
          {loading ? "Updating password..." : "Update Password"}
        </Button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center py-20">
        <div className="glass p-8 rounded-lg shadow-lg">
          {type === "login" || type === "register" ? (
            renderAuthForms()
          ) : type === "forgot-password" ? (
            renderForgotPasswordForm()
          ) : type === "update-password" ? (
            renderUpdatePasswordForm()
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
