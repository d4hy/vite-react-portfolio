export const ProjectCover = ({ project }) => {
  const CoverIcon = project.coverIcon;

  return (
    <div className="h-48 overflow-hidden rounded-t-lg">
      {CoverIcon ? (
        <div className="grid h-full place-items-center bg-primary/10 text-primary">
          <CoverIcon size={64} strokeWidth={1.25} aria-hidden="true" />
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      )}
    </div>
  );
};
