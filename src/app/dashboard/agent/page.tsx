import { PageHeader } from '@/components/dashboard/PageHeader';
import { VoiceAgentPanel } from '@/components/voice/VoiceAgentPanel';
import { getClinicAdmin } from '@/lib/auth/get-clinic-admin';

export default async function AgentPage() {
  const { clinic } = await getClinicAdmin();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Voice Agent"
        description="Test your live AI receptionist connected to your clinic schedule."
      />
      <div className="flex min-h-[55vh] items-center justify-center">
        <VoiceAgentPanel clinicId={clinic.id} />
      </div>
    </div>
  );
}
