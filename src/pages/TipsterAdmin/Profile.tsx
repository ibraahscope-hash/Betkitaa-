import React, { useState, useRef } from 'react';
import { TipsterShell } from '../../components/TipsterAdmin/TipsterShell';
import { useAdmin } from '../../context/AdminContext';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from 'sonner';
import { Camera, Link as LinkIcon } from 'lucide-react';
export function TipsterAdminProfile() {
  const { user } = useAuth();
  const { tipsters, updateTipster } = useAdmin();
  const tipsterId = user?.tipsterId || '';
  const tipster = tipsters.find((t) => t.id === tipsterId);
  const [formData, setFormData] = useState({
    name: tipster?.name || '',
    specialty: tipster?.specialty || '',
    location: tipster?.location || '',
    bio: tipster?.bio || '',
    goal: (tipster as any)?.goal || '',
    price: tipster?.price || 'Free',
    avatar: tipster?.avatar || ''
  });
  const handleSave = () => {
    updateTipster(tipsterId, formData);
    toast.success('Profile updated successfully');
  };
  if (!tipster) return null;
  return (
    <TipsterShell title="Edit Profile">
      <div className="p-4 space-y-6 pb-24">
        {/* Avatar Edit */}
        <AvatarEditor
          avatar={formData.avatar}
          onChange={(url) =>
          setFormData({
            ...formData,
            avatar: url
          })
          } />
        

        <div className="space-y-4 bg-brand-primary p-5 rounded-3xl border border-brand-secondary/20">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            Public Information
          </h3>

          <Input
            label="Display Name"
            value={formData.name}
            onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value
            })
            } />
          
          <Input
            label="Specialty"
            value={formData.specialty}
            onChange={(e) =>
            setFormData({
              ...formData,
              specialty: e.target.value
            })
            }
            placeholder="e.g. VIP Predictions" />
          
          <Input
            label="Location"
            value={formData.location}
            onChange={(e) =>
            setFormData({
              ...formData,
              location: e.target.value
            })
            } />
          
          <Input
            label="Subscription Price"
            value={formData.price}
            onChange={(e) =>
            setFormData({
              ...formData,
              price: e.target.value
            })
            }
            placeholder="e.g. TSh 500 or Free" />
          

          <div>
            <label className="text-xs font-bold text-brand-muted mb-1 block">
              Biography
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) =>
              setFormData({
                ...formData,
                bio: e.target.value
              })
              }
              rows={4}
              className="w-full bg-brand-primaryDark border border-brand-secondary/30 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-secondary resize-none"
              placeholder="Tell your followers about your betting strategy..." />
            
          </div>

          <div>
            <label className="text-xs font-bold text-brand-muted mb-1 block">
              Your Goal
            </label>
            <textarea
              value={formData.goal}
              onChange={(e) =>
              setFormData({
                ...formData,
                goal: e.target.value
              })
              }
              rows={2}
              className="w-full bg-brand-primaryDark border border-brand-secondary/30 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-secondary resize-none"
              placeholder="What is your mission as a tipster?" />
            
          </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 max-w-[480px] mx-auto p-4 bg-brand-primaryDark/95 backdrop-blur-md border-t border-brand-secondary/20 z-40">
        <Button onClick={handleSave} fullWidth className="py-4 text-base">
          Save Profile
        </Button>
      </div>
    </TipsterShell>);

}
// Inline avatar editor — supports both URL paste & local file pick (data URL)
function AvatarEditor({
  avatar,
  onChange



}: {avatar: string;onChange: (url: string) => void;}) {
  const [editing, setEditing] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange(String(reader.result));
      toast.success('Profile photo updated');
      setEditing(false);
    };
    reader.readAsDataURL(file);
  };
  const handleUrlApply = () => {
    if (!urlInput.trim()) {
      toast.error('Weka URL ya picha');
      return;
    }
    onChange(urlInput.trim());
    setUrlInput('');
    setEditing(false);
    toast.success('Profile photo updated');
  };
  return (
    <div className="flex flex-col items-center justify-center pt-4">
      <div className="relative">
        <img
          src={avatar}
          alt=""
          className="w-24 h-24 rounded-full object-cover border-4 border-brand-primaryDark shadow-xl" />
        
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="absolute bottom-0 right-0 w-8 h-8 bg-brand-secondary rounded-full flex items-center justify-center text-brand-primaryDark border-2 border-brand-primaryDark hover:brightness-110"
          aria-label="Change photo">
          
          <Camera className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-brand-muted mt-3 font-medium">
        {editing ? 'Choose source below' : 'Tap to change photo'}
      </p>

      {editing &&
      <div className="w-full mt-4 bg-brand-primary border border-brand-secondary/20 rounded-2xl p-4 space-y-3">
          <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-brand-primaryDark border border-white/10 text-sm font-bold text-white hover:border-brand-secondary/40">
          
            <Camera className="w-4 h-4 text-brand-secondary" />
            <span>Upload from device</span>
          </button>
          <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden" />
        

          <div className="flex items-center text-[10px] text-brand-muted uppercase tracking-wider">
            <div className="flex-1 h-px bg-white/10" />
            <span className="px-2">OR</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="flex items-center space-x-2 bg-brand-primaryDark border border-white/10 rounded-xl px-3 py-2">
            <LinkIcon className="w-4 h-4 text-brand-muted shrink-0" />
            <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste image URL"
            className="flex-1 bg-transparent text-sm text-white placeholder-brand-muted focus:outline-none" />
          
          </div>
          <div className="flex space-x-2">
            <button
            type="button"
            onClick={() => {
              setEditing(false);
              setUrlInput('');
            }}
            className="flex-1 py-2 rounded-xl text-sm font-bold text-white/70 bg-white/5 hover:bg-white/10">
            
              Cancel
            </button>
            <button
            type="button"
            onClick={handleUrlApply}
            className="flex-1 py-2 rounded-xl text-sm font-extrabold text-brand-primaryDark bg-brand-secondary hover:brightness-110">
            
              Apply URL
            </button>
          </div>
        </div>
      }
    </div>);

}