
"use client";

import React, { useEffect, useState, useRef } from 'react';
import { auth, db, storage } from '@/lib/firebase';
import { onAuthStateChanged, User, updatePassword, reauthenticateWithCredential, EmailAuthProvider, updateProfile } from 'firebase/auth';
import { ref as dbRef, get, update, onValue } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useRouter } from 'next/navigation';
import { Loader2, UserCircle, Edit, Mail, Phone, Lock, Eye, EyeOff, Upload, Camera, CheckCircle, Shield, MailCheck, AlertTriangle, Copy, Gift, ArrowRight, UserCog } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"


export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);

    const [profileData, setProfileData] = useState({
        username: '',
        email: '',
        nickname: ''
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                const userDbRef = dbRef(db, `users/${currentUser.uid}`);
                
                const unsubscribeSnapshot = onValue(userDbRef, (snapshot) => {
                    if (snapshot.exists()) {
                        const data = snapshot.val();
                        setUserData(data);
                        setProfileData({
                            username: data.username,
                            email: data.email,
                            nickname: data.nickname || ''
                        });
                    } else {
                        router.push('/login');
                    }
                    setLoading(false);
                });

                return () => unsubscribeSnapshot();
            } else {
                router.push('/login');
                setLoading(false);
            }
        });
        return () => unsubscribeAuth();
    }, [router]);

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        try {
            const userDbRef = dbRef(db, `users/${user.uid}`);
            await update(userDbRef, {
                nickname: profileData.nickname,
            });
            toast({
                title: (
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-bold text-foreground">Success</span>
                    </div>
                ),
                description: "Your nickname has been updated successfully.",
                duration: 2000,
            });
        } catch (error) {
            console.error("Profile update error:", error);
            toast({
                title: "Error",
                description: "Failed to update profile.",
                variant: "destructive",
            });
        }
    };

    const handlePasswordUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !user.email) return;

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast({ title: "Error", description: "New passwords do not match.", variant: "destructive" });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            toast({ title: "Error", description: "New password must be at least 6 characters.", variant: "destructive" });
            return;
        }

        const credential = EmailAuthProvider.credential(user.email, passwordData.currentPassword);

        try {
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, passwordData.newPassword);
            toast({
                title: "Success",
                description: "Password updated successfully.",
            });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setDialogOpen(false);
        } catch (error: any) {
            toast({
                title: "Error",
                description: `Failed to update password: ${error.message}`,
                variant: "destructive",
            });
        }
    };

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!event.target.files || event.target.files.length === 0 || !user) {
            return;
        }

        const file = event.target.files[0];
        setUploading(true);
        toast({ title: "Uploading...", description: "Your new profile picture is being uploaded." });

        try {
            const fileStorageRef = storageRef(storage, `profile_pictures/${user.uid}`);
            await uploadBytes(fileStorageRef, file);
            const photoURL = await getDownloadURL(fileStorageRef);
            
            const userDbRef = dbRef(db, `users/${user.uid}`);
            await update(userDbRef, { photoURL });

            if (auth.currentUser) {
                await updateProfile(auth.currentUser, { photoURL });
            }

            toast({
                title: "Success",
                description: "Profile picture updated successfully.",
            });
        } catch (error) {
            console.error("Upload error:", error);
            toast({
                title: "Upload Failed",
                description: "Could not upload your profile picture.",
                variant: "destructive",
            });
        } finally {
            setUploading(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: (
                <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="font-bold text-foreground">Copied!</span>
                </div>
            ),
            description: "User ID has been copied to clipboard.",
            duration: 2000,
        });
    };


    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="container mx-auto py-8 px-4 md:px-6 pb-24 md:pb-8">
             <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                    <UserCog className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Account Settings</h1>
                    <p className="text-muted-foreground text-sm">Manage your profile, password, and account settings.</p>
                </div>
            </div>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>Update your personal details here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleProfileUpdate}>
                            <div className="flex flex-col items-center space-y-4 mb-8">
                                <div className="relative">
                                    <Avatar className="h-32 w-32 border-4 border-primary/20">
                                        <AvatarImage src={userData?.photoURL || user?.photoURL || "https://placehold.co/128x128.png"} alt={userData?.username} data-ai-hint="trader avatar"/>
                                        <AvatarFallback className="text-4xl">{userData?.username?.charAt(0).toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <Button type="button" size="icon" className="absolute bottom-1 right-1 rounded-full h-8 w-8" onClick={handleAvatarClick} disabled={uploading}>
                                        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4"/>}
                                        <span className="sr-only">Change photo</span>
                                    </Button>
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                                </div>
                                <div className="text-center">
                                    <h2 className="text-2xl font-bold">{userData?.username}</h2>
                                     <div className="flex items-center justify-center gap-2 text-muted-foreground mt-1">
                                        <span>User ID: {userData?.userId}</span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 text-muted-foreground hover:text-foreground"
                                            onClick={() => copyToClipboard(userData?.userId)}
                                        >
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <div className="space-y-2">
                                    <Label htmlFor="username">Username</Label>
                                    <Input id="username" value={profileData.username} disabled />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="nickname">Nickname</Label>
                                    <div className="relative">
                                        <Input id="nickname" value={profileData.nickname} onChange={(e) => setProfileData({...profileData, nickname: e.target.value })} placeholder="e.g. Pro Trader" className="pr-20" />
                                        <Button type="submit" size="sm" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7">Save</Button>
                                    </div>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" value={profileData.email} disabled />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                </Card>
                
                <Card className="animate-fade-in">
                     <CardHeader>
                        <CardTitle>Account Verification</CardTitle>
                        <CardDescription>Check your email and identity verification status.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                            <div className="flex items-center gap-4">
                                {user?.emailVerified ? (
                                    <MailCheck className="w-8 h-8 text-green-500" />
                                ) : (
                                    <AlertTriangle className="w-8 h-8 text-yellow-500" />
                                )}
                                <div>
                                    <h3 className="font-semibold text-foreground">Email Verification</h3>
                                    <p className="text-sm text-muted-foreground">Your email address status.</p>
                                </div>
                            </div>
                            {user?.emailVerified ? (
                                <div className="flex items-center gap-2 text-green-600 font-medium">
                                    <CheckCircle className="w-5 h-5"/>
                                    <span>Verified</span>
                                </div>
                            ) : (
                                <Button size="sm" variant="outline" className="text-yellow-600 border-yellow-500 hover:bg-yellow-50 hover:text-yellow-700">
                                    Verify Now
                                </Button>
                            )}
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                            <div className="flex items-center gap-4">
                                {userData?.isVerified ? (
                                    <Shield className="w-8 h-8 text-green-500" />
                                ) : (
                                    <AlertTriangle className="w-8 h-8 text-yellow-500" />
                                )}
                                <div>
                                    <h3 className="font-semibold text-foreground">Identity Verification</h3>
                                    <p className="text-sm text-muted-foreground">Your identity verification status.</p>
                                </div>
                            </div>
                            {userData?.isVerified ? (
                                 <div className="flex items-center gap-2 text-green-600 font-medium">
                                    <CheckCircle className="w-5 h-5"/>
                                    <span>Verified</span>
                                </div>
                            ) : (
                                <Button size="sm" variant="outline" className="text-yellow-600 border-yellow-500 hover:bg-yellow-50 hover:text-yellow-700">
                                    Verify Now
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Security Settings</CardTitle>
                        <CardDescription>Manage your account security settings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2">
                            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button>Change Password</Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[425px]">
                                    <DialogHeader>
                                        <DialogTitle>Change Password</DialogTitle>
                                        <DialogDescription>
                                            For security, please do not share your password with anyone.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <form onSubmit={handlePasswordUpdate} className="space-y-6 py-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="currentPassword">Current Password</Label>
                                            <Input id="currentPassword" type="password" value={passwordData.currentPassword} onChange={e => setPasswordData({...passwordData, currentPassword: e.target.value})} required/>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="newPassword">New Password</Label>
                                            <Input id="newPassword" type="password" value={passwordData.newPassword} onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})} required/>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                            <Input id="confirmPassword" type="password" value={passwordData.confirmPassword} onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})} required/>
                                        </div>
                                        <DialogFooter>
                                            <DialogClose asChild>
                                                <Button type="button" variant="secondary">Cancel</Button>
                                            </DialogClose>
                                            <Button type="submit">Update Password</Button>
                                        </DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                             <Button variant="outline">Two Factor</Button>
                        </div>
                    </CardContent>
                </Card>

                 <Card className="animate-fade-in group hover:border-primary/50 transition-all duration-300">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                           <Gift className="w-6 h-6 text-primary"/>
                        </div>
                        <div>
                            <CardTitle>Affiliate Program</CardTitle>
                            <CardDescription>Earn rewards by inviting friends to our platform.</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                            Share your unique referral link and earn a commission on your friends' trading fees. The more they trade, the more you earn! Rewards include trading fee discounts and special bonuses.
                        </p>
                        <Button variant="outline">
                            Get Started <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
