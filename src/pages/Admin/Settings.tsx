import React from 'react';
import { AdminShell } from '../../components/Admin/AdminShell';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from 'sonner';
export function AdminSettings() {
  const handleSave = () => {
    toast.success('Settings saved successfully');
  };
  return (
    <AdminShell title="App Settings">
      <div className="p-4 space-y-6">
        <div className="bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20 space-y-4">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            General Settings
          </h3>
          <Input label="App Name" defaultValue="BetKitaa" />
          <Input label="Support Email" defaultValue="support@betkitaa.app" />
          <Input label="WhatsApp Number" defaultValue="+255 700 000 000" />
        </div>

        <div className="bg-brand-primary p-4 rounded-2xl border border-brand-secondary/20 space-y-4">
          <h3 className="text-sm font-bold text-brand-secondary uppercase">
            Banner Management
          </h3>
          <Input
            label="Hero Banner Image URL"
            defaultValue="https://files.catbox.moe/i2xkwl.jpg" />
          
          <p className="text-[10px] text-brand-muted">
            This image will be displayed on the home page carousel.
          </p>
        </div>

        <Button onClick={handleSave} fullWidth>
          Save Settings
        </Button>
      </div>
    </AdminShell>);

}