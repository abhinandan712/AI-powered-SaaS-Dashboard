"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { User, Bell, Shield, Palette, Check, Loader2 } from "lucide-react";
import type { NotificationPrefs } from "@/types";
import {
  profileSchema,
  passwordChangeSchema,
  type ProfileFormValues,
  type PasswordChangeFormValues,
} from "@/lib/validations";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useTheme } from "@/components/theme-provider";
import {
  changePassword,
  fetchCurrentSession,
  updateProfile,
} from "@/services/auth.service";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [profileSaved, setProfileSaved] = useState(false);

  const [prefs, setPrefs] = useLocalStorage<NotificationPrefs>(
    "pulseai-notifications",
    {
      aiAlerts: true,
      weeklyDigest: true,
      projectUpdates: true,
      securityEmails: true,
    }
  );

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      role: "Owner",
      bio: "",
    },
  });

  const passwordForm = useForm<PasswordChangeFormValues>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  useEffect(() => {
    fetchCurrentSession().then((session) => {
      if (session) {
        profileForm.reset({
          name: session.name,
          email: session.email,
          company: session.company ?? "",
          role: session.role,
          bio: session.bio ?? "",
        });
      }
    });
  }, [profileForm]);

  const onSaveProfile = async (values: ProfileFormValues) => {
    try {
      const updated = await updateProfile(values);
      setProfileSaved(true);
      toast.success(`Profile saved for ${updated.name}.`);
      setTimeout(() => setProfileSaved(false), 1800);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to update profile."
      );
    }
  };

  const onChangePassword = async (values: PasswordChangeFormValues) => {
    try {
      await changePassword(values);
      passwordForm.reset();
      toast.success("Password updated securely.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to update password."
      );
    }
  };

  return (
    <div className="space-y-6 animate-slide-up max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--fg)]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--muted-fg)]">
          Manage your profile, appearance, notification preferences, and password.
        </p>
      </div>

      {/* User Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <User className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>
                Persisted via `PATCH /api/auth/profile` and reflected in your session cookie
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={profileForm.handleSubmit(onSaveProfile)}
            className="space-y-4"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="set-name">Full Name</Label>
                <Input id="set-name" {...profileForm.register("name")} />
                {profileForm.formState.errors.name && (
                  <p className="mt-1 text-xs text-rose-500">
                    {profileForm.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="set-email">Email Address</Label>
                <Input
                  id="set-email"
                  type="email"
                  {...profileForm.register("email")}
                />
                {profileForm.formState.errors.email && (
                  <p className="mt-1 text-xs text-rose-500">
                    {profileForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="set-company">Company</Label>
                <Input id="set-company" {...profileForm.register("company")} />
              </div>
              <div>
                <Label htmlFor="set-role">Role</Label>
                <Input
                  id="set-role"
                  readOnly
                  {...profileForm.register("role")}
                  className="opacity-70 cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="set-bio">Short Bio</Label>
              <Textarea id="set-bio" {...profileForm.register("bio")} />
            </div>

            <Button
              type="submit"
              disabled={profileForm.formState.isSubmitting}
            >
              {profileForm.formState.isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : profileSaved ? (
                <>
                  <Check className="h-4 w-4" />
                  Saved
                </>
              ) : (
                "Save profile"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Theme Preferences */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <Palette className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <CardTitle>Theme Preferences</CardTitle>
              <CardDescription>
                Choose how PulseAI looks across your devices
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant={theme === "light" ? "primary" : "secondary"}
            onClick={() => {
              setTheme("light");
              toast.success("Switched to light mode");
            }}
          >
            Light Mode
          </Button>
          <Button
            type="button"
            variant={theme === "dark" ? "primary" : "secondary"}
            onClick={() => {
              setTheme("dark");
              toast.success("Switched to dark mode");
            }}
          >
            Dark Mode
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <Bell className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Control which workspace alerts you receive
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="divide-y divide-[var(--border)] p-0">
          {[
            {
              key: "aiAlerts" as const,
              title: "AI Usage & Latency Alerts",
              desc: "Notify when latency spikes or quota crosses 80%.",
            },
            {
              key: "weeklyDigest" as const,
              title: "Weekly Analytics Digest",
              desc: "Receive a Monday morning summary of AI requests and activity.",
            },
            {
              key: "projectUpdates" as const,
              title: "Project Status Changes",
              desc: "Alerts when a project is created, reviewed, or archived.",
            },
            {
              key: "securityEmails" as const,
              title: "Security & Sign-in Emails",
              desc: "Recommended notifications for account security events.",
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="text-sm font-medium text-[var(--fg)]">
                  {item.title}
                </p>
                <p className="text-xs text-[var(--muted-fg)]">{item.desc}</p>
              </div>
              <Switch
                checked={prefs[item.key]}
                label={item.title}
                onChange={(checked) => {
                  setPrefs((prev) => ({ ...prev, [item.key]: checked }));
                  toast.success(
                    `${item.title} ${checked ? "enabled" : "disabled"}`
                  );
                }}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Password Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <div>
              <CardTitle>Password Management</CardTitle>
              <CardDescription>
                Verified and re-hashed server-side with `crypto.scrypt`
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={passwordForm.handleSubmit(onChangePassword)}
            className="space-y-4 max-w-md"
            noValidate
          >
            <div>
              <Label htmlFor="cur-pw">Current Password</Label>
              <Input
                id="cur-pw"
                type="password"
                {...passwordForm.register("currentPassword")}
              />
              {passwordForm.formState.errors.currentPassword && (
                <p className="mt-1 text-xs text-rose-500">
                  {passwordForm.formState.errors.currentPassword.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="new-pw">New Password</Label>
              <Input
                id="new-pw"
                type="password"
                {...passwordForm.register("newPassword")}
              />
              {passwordForm.formState.errors.newPassword && (
                <p className="mt-1 text-xs text-rose-500">
                  {passwordForm.formState.errors.newPassword.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="confirm-pw">Confirm New Password</Label>
              <Input
                id="confirm-pw"
                type="password"
                {...passwordForm.register("confirmNewPassword")}
              />
              {passwordForm.formState.errors.confirmNewPassword && (
                <p className="mt-1 text-xs text-rose-500">
                  {passwordForm.formState.errors.confirmNewPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={passwordForm.formState.isSubmitting}
            >
              {passwordForm.formState.isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update password"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
