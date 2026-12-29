import { AreaProjectCard } from '@/components/AreaProjectCard';
import { AreaQuoteForm } from '@/components/AreaQuoteForm';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { ElectricalSvg, PaintingSvg, CarpentrySvg, PlumbingSvg, PalisadesCarportsSvg, PavingSvg, MaintenanceSvg, GlassWorksSvg, FlooringSvg, GuttersFasciaSvg, AluminiumWindowsDoorsSvg } from '@/components/icons/TradeSvgs';
import { businessConfig } from '@/config/business';
import { servicesData } from '@/data/services';
import type { Metadata } from 'next';
import Link from 'next/link';

const title = 'Handyman Services in Bedfordview | Dynamic Handyman';
const description = 'Repairs, maintenance and renovation work in Bedfordview, Germiston. See a completed home renovation and ask Dynamic Handyman about your project.';
const url = `${businessConfig.websiteUrl}/areas-we-serve/bedfordview`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: ['/dynamic-handyman-services-og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/dynamic-handyman-services-og.png'] },
};

const serviceIcons = {
  electrical: ElectricalSvg, painting: PaintingSvg, carpentry: CarpentrySvg,
  plumbing: PlumbingSvg, palisades: PalisadesCarportsSvg, paving: PavingSvg,
  maintenance: MaintenanceSvg, 'glass-works': GlassWorksSvg, flooring: FlooringSvg,
  'gutters-fascia': GuttersFasciaSvg, 'aluminium-windows-doors': AluminiumWindowsDoorsSvg,
};

const faqs = [
  { question: 'Do you provide handyman services in Bedfordview?', answer: 'We consider repair, maintenance and renovation enquiries in Bedfordview. Send the property location and work details so we can confirm availability.' },
  { question: 'What work have you completed in Bedfordview?', answer: 'A home renovation project included tiling, kitchen cupboard work, electrical work, plumbing, painting and refurbishment of built-in cupboards.' },
  { question: 'Can you help with more than one type of work?', answer: 'Yes. Include the full list of work in your enquiry. We can review the scope together and explain the appropriate next steps.' },
  { question: 'Can I get a quote without a site visit?', answer: 'Photos and measurements may be enough to discuss clearly defined work. If the scope or site conditions need checking, we may arrange an assessment before preparing a quote.' },
  { question: 'What should I include in my enquiry?', answer: 'Send your Bedfordview property location, a description of the work, photos where possible, access details and your preferred timeframe.' },
];

export default async function BedfordviewPage() {
  const photoDescriptions = [
    'Tiled floor and built-in cupboard in a renovated Bedfordview room',
    'Painted interior wall and tiled floor in a Bedfordview home',
    'Kitchen sink, countertop and fitted cupboards after renovation',
    'Renovated kitchen cabinetry and worktop',
    'Bathroom tiling and bath installation',
    'Bathroom fixtures and tiled shower area',
    'Finished ceiling light and interior painting',
    'Bathroom renovation with tiled walls and vanity',
    'Painted textured interior wall and ceiling trim',
    'Renovated room with tiled floor and wood-framed window',
    'Kitchen cupboards and sink installation',
    'Tiled bathroom with toilet installation',
    'Bathroom vanity, bath and wall tiling',
    'Decorative bathroom wall tiles beside the bath',
    'Kitchen sink and tiled backsplash installation',
    'Painted living area with tiled floor and window',
    'Refurbished built-in sliding wardrobe',
    'Interior sliding door and finished paintwork',
    'Painted interior wall, tiled floor and bathroom entrance',
  ];
  const photos = photoDescriptions.map((altText, index) => ({
    imageUrl: `/images/projects/bedfordview/bedfordview-renovation-${String(index + 1).padStart(2, '0')}.avif`,
    altText,
  }));
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'Home', item: businessConfig.websiteUrl },
      { name: 'Areas We Serve', item: `${businessConfig.websiteUrl}/areas-we-serve` },
      { name: 'Bedfordview', item: url },
    ].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
  };

  return <div className="flex min-h-screen flex-col bg-white">
    <Header />
    <main className="flex-grow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8">
        <div className="bg-[#082F51] p-7 text-white shadow-xl sm:p-12 lg:p-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-300"><ol className="flex flex-wrap gap-2"><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/areas-we-serve">Areas We Serve</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="text-white">Bedfordview</li></ol></nav>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-sky-200">Bedfordview, Germiston</p>
          <h1 className="max-w-4xl text-3xl font-extrabold uppercase tracking-tighter sm:text-5xl lg:text-6xl">Handyman Services in Bedfordview</h1>
          <p className="mt-6 max-w-3xl leading-relaxed text-slate-200">Dynamic Handyman provides home repairs, property maintenance and renovation work in Bedfordview. We are based in Eden Park, Alberton, and travel to Bedfordview for projects subject to the work required and current scheduling.</p>
          <Link href="#bedfordview-quote" className="mt-7 inline-block bg-white px-6 py-3 text-sm font-bold text-[#123E61] hover:bg-sky-100">Request a Quote</Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="bg-[#F4F7F9] p-6 sm:p-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#123E61]">Repairs and Renovations in Bedfordview</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">We work with homeowners, landlords and businesses on practical property projects. Bedfordview work can involve one repair or several tasks at the same property. Share the property type, access arrangements and the work you need so we can review the scope.</p>
          <h2 className="mt-10 text-3xl font-extrabold tracking-tight text-[#123E61]">Services Available in Bedfordview</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">Explore the services below and contact us with your Bedfordview project details. Availability and the quotation process depend on the scope and site conditions.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{servicesData.map(service => {
            const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
            return <li key={service.id}><Link href={`/services/${service.id}`} className="flex h-full items-center justify-between gap-4 border border-[#D9DEE2] bg-white p-5 text-sm font-bold text-[#123E61] transition-colors hover:border-[#19547E] hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#19547E]"><span className="flex items-center gap-3">{Icon && <span aria-hidden="true" className="shrink-0"><Icon className="h-10 w-12" /></span>}<span>{service.title}</span></span><span aria-hidden="true" className="text-[#19547E]">→</span></Link></li>;
          })}</ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="bedfordview-work-heading">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div><h2 id="bedfordview-work-heading" className="text-3xl font-extrabold text-[#123E61]">Our Work in Bedfordview</h2><p className="mt-4 leading-relaxed text-slate-700">This home renovation included floor tiling, kitchen cupboard work, electrical work, plumbing, painting and refurbishment of built-in cupboards.</p><Link href="/gallery" className="mt-6 inline-block font-bold text-[#123E61] underline underline-offset-4">View All Our Work <span aria-hidden="true">→</span></Link></div>
          <AreaProjectCard title="Home Renovation" location="Bedfordview, Germiston" description="Tiling, kitchen cupboards, electrical work, plumbing, painting and refurbished built-in cupboards." photos={photos} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8" aria-labelledby="bedfordview-faq-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]"><h2 id="bedfordview-faq-heading" className="text-3xl font-extrabold text-[#123E61]">Frequently Asked Questions</h2><div className="space-y-4">{faqs.map(faq => <article key={faq.question} className="bg-[#F4F7F9] p-6"><h3 className="text-lg font-bold text-[#123E61]">{faq.question}</h3><p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p></article>)}</div></div>
      </section>

      <section id="bedfordview-quote" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-md bg-[#082F51] p-7 text-white sm:p-12 lg:grid-cols-2 lg:items-start"><div><h2 className="text-3xl font-extrabold">Request a Handyman Quote in Bedfordview</h2><p className="mt-4 max-w-3xl leading-relaxed text-slate-200">Tell us where the Bedfordview property is, what work is needed and your preferred timeframe. Add photos if you can. We will review the details and confirm whether Dynamic Handyman can assist.</p><div className="mt-7 flex flex-wrap gap-4"><a href={businessConfig.phone.telHref} className="bg-white px-6 py-3 text-sm font-bold text-[#123E61] hover:bg-sky-100">Call {businessConfig.phone.display}</a><a href={businessConfig.phone.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-bold text-[#123E61] hover:bg-sky-100"><WhatsAppIcon />WhatsApp Us</a></div></div><AreaQuoteForm city="Bedfordview, Germiston" /></div>
      </section>
    </main>
    <Footer />
  </div>;
}
