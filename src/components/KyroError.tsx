type Props = {
  reason: string;
  message: string;
};

export default function KyroError({ reason: _reason, message }: Props) {
  // NOTE: reason is intentionally unused in UI — never expose token hints to client
  return (
    <div
      data-testid="kyro-error"
      className="max-w-2xl mx-auto my-4 px-6 py-4 bg-mist/20 border border-mist/40 rounded-sm text-center"
    >
      <p className="text-ink/60 font-serif text-sm">⚠ 키로 일시 점검 중</p>
      <p className="text-ink/50 text-xs mt-1 font-serif">{message}</p>
      <p className="text-mist text-xs mt-2 font-serif italic">잠시 후 다시 와 주십시오.</p>
    </div>
  );
}
