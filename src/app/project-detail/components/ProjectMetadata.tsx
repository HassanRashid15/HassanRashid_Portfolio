import { User, Clock, Briefcase } from 'lucide-react';

interface Project {
  client: string;
  clientType: 'individual' | 'organization';
  year?: string;
  role?: string;
  logo?: string | null;
}

function MetaItem({ label, value, icon, logo }: { label: string, value: string, icon: React.ReactNode, logo?: string | null }) {
    return (
        <div className="space-y-0 md:w-100 w-50 flex flex-col items-start flex-wrap">
            <div className="text-[15px] capitalize font-semibold tracking-[0px] text-white/90 pb-3">
                {label}
            </div>
            <div className="text-sm font-semibold text-white/90 flex items-center gap-2 flex-wrap">
                {logo && (
                    <div className="w-8 h-8 overflow-hidden rounded relative flex-shrink-0">
                        <img src={logo} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-contain" />
                    </div>
                )}
                <span className="flex-1 min-w-0">{value}.</span>
            </div>
        </div>
    );
}

interface ProjectMetadataProps {
  project: Project;
}

export function ProjectMetadata({ project }: ProjectMetadataProps) {
  return (
    <aside className="lg:col-span-3">
      <div className="sticky top-32 p-6 rounded-2xl border border-2 border-border/30 space-y-6 px-4 glass">
        <MetaItem
          label={project.clientType === 'individual' ? 'Client' : 'Organization'}
          value={project.client}
          icon={<User size={14} />}
          logo={project.clientType === 'organization' ? project.logo : null}
        />
        <MetaItem
          label="Year"
          value={project.year || "2024"}
          icon={<Clock size={14} />}
        />
        <MetaItem
          label="Role"
          value={project.role || "Developer"}
          icon={<Briefcase size={14} />}
        />
      </div>
    </aside>
  );
}
