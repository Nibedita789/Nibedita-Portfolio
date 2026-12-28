export interface AccessStatusFabProps {
  visitorId: string | null;
  checking: boolean;
  message: string | null;
  onCheckAccess: () => void;
  onClearVisitor: () => void;
}
