interface Props {
  title: string;
  badge?: string;
  description?: string;
}

export default function SiteHeading({ title, badge, description }: Props) {
  return (
    <div className="flex flex-col mx-auto  mb-8">
      {badge && (
        <span className="block tracking-widest uppercase text-sm font-semibold text-accent font-mono mb-2">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold mb-4">{title}</h2>
      {description && (
        <p className="text-muted-foreground max-w-lg">{description}</p>
      )}
    </div>
  );
}
