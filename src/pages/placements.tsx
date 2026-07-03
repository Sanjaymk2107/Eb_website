import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, TrendingUp, Building2 } from "lucide-react";
import { placedStudentsUrl, partners } from "@/lib/data";
import Footer from "@/components/footer";
import CompanyCarousel from "@/components/company-carousel";


/* ─── Replace with your actual image URLs ───────────────────────────────── */
const placementImages: string[] = placedStudentsUrl;

/* ─── Stats ──────────────────────────────────────────────────────────────── */
const stats = [
    { icon: Users, label: "Students Placed", value: "500+" },
    { icon: Building2, label: "Hiring Partners", value: "80+" },
    { icon: TrendingUp, label: "Avg Package", value: "6 LPA" },
    { icon: Trophy, label: "Top Package", value: "18 LPA" },
];

function Placements() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <>
            <section className="relative w-full overflow-hidden pt-24 mt-20">

                {/* Ambient glows */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute left-1/3 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-amber-500/[0.05] blur-3xl" />
                    <div className="absolute right-0 bottom-0 h-[300px] w-[400px] rounded-full bg-violet-600/[0.04] blur-3xl" />
                </div>

                <div className="mx-auto  px-4 sm:px-6 lg:px-8">
                    <div className="mb-4 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            Our {" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                Partners
                            </span>
                        </h2>
                    </div>

                    <CompanyCarousel companies={partners} />

                </div>

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="mb-4 flex justify-center">
                        <Badge
                            variant="outline"
                            className="border-amber-500/30 bg-amber-500/10 text-amber-600 text-sm px-4 py-1"
                        >
                            🏆 Placement Highlights
                        </Badge>
                    </div>

                    <div className="mb-4 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            Our Students,{" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                Their Success
                            </span>
                        </h2>
                    </div>

                    <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
                        From classrooms to boardrooms — real students, real placements, real impact.
                    </p>

                    {/* Stat strip */}
                    <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {stats.map(({ icon: Icon, label, value }) => (
                            <div
                                key={label}
                                className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-5"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">
                                    <Icon className="h-5 w-5 text-amber-400" />
                                </div>
                                <span className="text-2xl font-bold text-foreground">{value}</span>
                                <span className="text-sm text-muted-foreground">{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Image Grid */}
                    <div className="columns-1 gap-8 sm:columns-2 lg:columns-3 xl:columns-4">
                        {placementImages.map((url, i) => (
                            <div
                                key={i}
                                onClick={() => setSelected(url)}
                                className="group mb-8 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-all duration-300 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/[0.07] hover:-translate-y-1"
                            >
                                <img
                                    src={url}
                                    alt={`Placement ${i + 1}`}
                                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mx-auto px-4 sm:px-6 lg:px-8 my-10">
                    <div className="mb-10 text-center">
                        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            ALL OUR {" "}
                            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                                PARTNERS
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-10 place-items-center w-[80%] mx-auto">
                        {
                            partners.map((partner) => (
                                <img key={partner.id} src={partner.logo} alt={partner.name} className="w-20 h-20 object-contain hover:scale-110 transition" />
                            ))
                        }
                    </div>

                </div>

                <Footer />
            </section>

            {/* Lightbox */}
            {selected && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setSelected(null)}
                >
                    <div
                        className="relative max-h-[90vh] max-w-2xl w-full overflow-hidden rounded-2xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selected}
                            alt="Placement"
                            className="w-full h-auto object-contain"
                        />
                        <button
                            onClick={() => setSelected(null)}
                            className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white text-lg font-bold hover:bg-black/80 transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

        </>
    );
}

export default Placements