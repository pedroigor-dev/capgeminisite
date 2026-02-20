import ApplicationForm from '@/components/form/ApplicationForm';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-60" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#0070AD] rounded-full blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0070AD] rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 container mx-auto px-4 py-12">
        <ApplicationForm />
      </div>
    </main>
  );
}

export const metadata = {
  title: 'Capgemini - Candidatura Full Stack Engineer',
  description: 'Formulário de candidatura para a vaga de Full Stack Engineer (Java + Angular) na Capgemini',
  keywords: ['Capgemini', 'Full Stack', 'Java', 'Angular', 'Vagas', 'Emprego'],
};
