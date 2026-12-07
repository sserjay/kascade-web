import Logo from "@/components/shared/logo";
import { ModeToggle } from "@/components/shared/mode-toggle";
import DashboardMobileHeader from "./dashboard-mobile";
import { UserActions } from "@/features/user/components/user-actions";
import { User } from "@/features/user/types/user.type";

interface Props {
  user: User;
}

export default function DashboardHeader({ user }: Props) {
  return (
    <header className="border-b bg-sidebar">
      <div className="px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <DashboardMobileHeader />
          <Logo />
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <UserActions user={user} />
        </div>
      </div>
    </header>
  );
}
