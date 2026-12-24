import ProjectPage from "@/components/ProjectPage";
import { projects } from "@/data/projects";


export default async function Page({params}){

    const {slug} = await params;

    const index = projects.findIndex((p)=>p.slug === slug)
    const project = projects[index]

    return (
        <>
            <ProjectPage project = {project} />
        </>
    );
}










// export default async function Page({ params }) {
//   const { slug } = await params;
//   const project = projects.find((item) => item.slug === slug);

//   if (!project) {
//     notFound();
//   }

//   return (
//     <main className="min-h-screen w-full bg-white px-10 pt-[6rem] pb-16 text-[#010101]">
//       <Navbar />

//       <div className="mx-auto max-w-5xl">
//         <Link
//           href="/"
//           className="inline-block text-sm text-neutral-600 hover:text-[#010101] mb-8"
//         >
//           ← Back to projects
//         </Link>

//         <p className="text-sm uppercase tracking-widest text-neutral-500">
//           {project.number}
//         </p>
//         <h1 className="mt-2 text-4xl font-medium">{project.title}</h1>

//         {project.coverImage && (
//           <div className="mt-8 aspect-[16/10] w-full overflow-hidden bg-neutral-100">
//             <img
//               src={project.coverImage}
//               alt={project.title}
//               className="h-full w-full object-cover"
//             />
//           </div>
//         )}
//       </div>
//     </main>
//   );
// }