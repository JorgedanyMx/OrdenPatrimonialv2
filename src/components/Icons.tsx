import {
  ArrowLeftRight, Briefcase, Building, Building2, Compass, FileSignature, Gavel,
  HardHat, HeartHandshake, Handshake, Landmark, Leaf, MessagesSquare, Scale,
  ShieldCheck, UserCheck, Users, UsersRound, Wheat,
  type LucideIcon,
} from "lucide-react";
import type { AreaIcon, ServiceIcon } from "../data/content";

export const areaIcons: Record<AreaIcon, LucideIcon> = {
  civil: FileSignature,
  familiar: UsersRound,
  agraria: Wheat,
  inmobiliaria: Building2,
  mercantil: Briefcase,
  laboral: HardHat,
  corporativa: Building,
  ambiental: Leaf,
  administrativo: Landmark,
  penal: Gavel,
};

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  consultoria: MessagesSquare,
  mediacion: Users,
  etica: ShieldCheck,
  representacion: UserCheck,
  conciliacion: Handshake,
  humanismo: HeartHandshake,
  negociacion: ArrowLeftRight,
  litigio: Scale,
  acompanamiento: Compass,
};
