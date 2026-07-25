"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  MapPin,
  BedDouble,
  Bath,
  Car,
  Calendar,
  Ruler,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowUpRight,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import type { Property } from "@/lib/properties-data";
import BookingDialog from "@/components/BookingDialog";

export default function PropertyDetailClient({
  property,
  related,
}: {
  property: Property;
  related: Property[];
}) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const visibleReviews = showAllReviews ? property.reviews : property.reviews.slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-22 sm:px-6 ">
      {/* Breadcrumb */}
      <nav className="font-sans mb-4 flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-neutral-800">Home</Link>
        <span>›</span>
        <span className="text-neutral-800">Property details</span>
      </nav>

      {/* Title row */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h1 className="font-display text-3xl leading-[0.95] text-neutral-950 sm:text-4xl lg:text-5xl">
            {property.name.toUpperCase()}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="font-sans rounded-full bg-blue-700 px-3 py-1 text-[11px] font-semibold text-white">
              {property.listingType}
            </span>
            <span className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5"
                  fill={i < Math.round(property.rating) ? "currentColor" : "none"}
                />
              ))}
              <span className="font-sans ml-1 text-xs text-neutral-500">
                ({property.reviewCount} Reviews)
              </span>
            </span>
          </div>
          <p className="font-sans mt-2 flex items-center gap-1 text-sm text-neutral-500">
            <MapPin className="h-4 w-4" />
            {property.location}
          </p>
        </div>

        <div className="text-left sm:text-right">
          <p className="font-display text-3xl text-neutral-950">{property.price} onwards</p>
          <p className="font-sans text-xs text-neutral-500">{property.pricePerSqft}</p>
        </div>
      </div>

      {/* Gallery */}
      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:col-span-2 sm:aspect-auto sm:h-full">
          <Image
            src={property.images[activeImage]}
            alt={property.name}
            fill
            sizes="(min-width: 640px) 66vw, 100vw"
            className="object-cover"
            priority
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
          {property.images.slice(1, 5).map((img, i) => {
            const isLastVisible = i === 3 && property.images.length > 5;
            return (
              <button
                key={img}
                onClick={() => setActiveImage(i + 1)}
                className="relative aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={img}
                  alt={`${property.name} photo ${i + 2}`}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                {isLastVisible && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="font-display text-lg text-white">
                      +{property.images.length - 5}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Left column */}
        <div className="lg:col-span-2">
          {/* Overview */}
          <h2 className="font-display text-2xl text-neutral-950">OVERVIEW</h2>
          <div className="font-sans mt-4 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-100 p-5 sm:grid-cols-5">
            {[
              { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
              { icon: Bath, label: "Bathrooms", value: property.bathrooms },
              { icon: Car, label: "Garage", value: property.garage },
              { icon: Calendar, label: "Year Built", value: property.yearBuilt },
              { icon: Ruler, label: "Area Size", value: `${property.areaSqft.toLocaleString()} Sq Ft` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                <Icon className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-semibold text-neutral-900">{value}</span>
                <span className="text-[11px] text-neutral-500">{label}</span>
              </div>
            ))}
          </div>

          {/* Information table */}
          <h2 className="font-display mt-10 text-2xl text-neutral-950">INFORMATION</h2>
          <div className="font-sans mt-4 grid grid-cols-2 gap-y-4 rounded-2xl border border-neutral-100 p-5 sm:grid-cols-5">
            {[
              ["Price", property.price],
              ["Area Size", `${property.areaSqft.toLocaleString()} Sq Ft`],
              ["Rooms", property.rooms],
              ["Year Built", property.yearBuilt],
              ["Land Area Size", `${property.landAreaSqft.toLocaleString()} Sq Ft`],
              ["Property ID", property.propertyId],
              ["Bedrooms", property.bedrooms],
            ].map(([label, value]) => (
              <div key={label as string}>
                <p className="text-[11px] text-neutral-500">{label}</p>
                <p className="mt-1 text-sm font-medium text-neutral-900">{value}</p>
              </div>
            ))}
          </div>

          {/* Amenities */}
          {property.amenities.length > 0 && (
            <div className="font-sans mt-6 flex flex-wrap gap-3">
              {property.amenities.map((a) => (
                <span
                  key={a}
                  className="flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-600" />
                  {a}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          {property.description.length > 0 && (
            <div className="font-sans mt-6 space-y-3 text-sm leading-relaxed text-neutral-600">
              {property.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}

          {/* Map */}
          <div className="mt-10 flex items-center justify-between">
            <h2 className="font-display text-2xl text-neutral-950">MAP LOCATION</h2>
            <a
              href={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              Open Map <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl">
            <iframe
              title="Property location"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${property.coordinates.lat},${property.coordinates.lng}&output=embed`}
            />
          </div>

          {/* Floor plans */}
          {property.floorPlans.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-2xl text-neutral-950">FLOOR PLANS</h2>
              <div className="mt-4 space-y-3">
                {property.floorPlans.map((fp) => (
                  <details
                    key={fp.title}
                    className="group rounded-2xl border border-neutral-100"
                    open
                  >
                    <summary className="font-sans flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm">
                      <span className="font-medium text-neutral-900">{fp.title}</span>
                      <span className="flex items-center gap-4 text-xs text-neutral-500">
                        <span>{fp.areaSqft.toLocaleString()} Sq Ft</span>
                        <span>{fp.bedrooms} bd</span>
                        <span>{fp.bathrooms} ba</span>
                        <span className="font-semibold text-neutral-800">{fp.price} onwards</span>
                        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                      </span>
                    </summary>
                    <div className="relative aspect-[4/3] w-full border-t border-neutral-100 sm:aspect-[16/9]">
                      <Image
                        src={fp.image}
                        alt={fp.title}
                        fill
                        sizes="(min-width: 1024px) 700px, 100vw"
                        className="object-contain p-4"
                      />
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Video */}
          {property.videoUrl && (
            <div className="mt-10">
              <h2 className="font-display text-2xl text-neutral-950">VIDEO</h2>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl">
                <iframe
                  className="h-full w-full"
                  src={property.videoUrl}
                  title={`${property.name} walkthrough`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* Reviews */}
          {property.reviews.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl text-neutral-950">WHAT OUR CUSTOMERS SAY</h2>
                <button
                  onClick={() => setDialogOpen(true)}
                  className="font-sans rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Write A Review
                </button>
              </div>
              <div className="font-sans mt-2 flex items-center gap-2 text-sm text-neutral-500">
                <span className="font-semibold text-neutral-900">{property.rating.toFixed(1)}</span>
                <span className="flex text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5" fill={i < Math.round(property.rating) ? "currentColor" : "none"} />
                  ))}
                </span>
                <span>{property.reviewCount} reviews</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleReviews.map((r) => (
                  <div key={r.name} className="rounded-2xl bg-neutral-950 p-5 text-white">
                    <span className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5" fill={i < r.rating ? "currentColor" : "none"} />
                      ))}
                    </span>
                    <p className="font-sans mt-3 text-sm leading-relaxed text-white/80">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="relative h-8 w-8 overflow-hidden rounded-full bg-white/10">
                        <Image src={r.avatar} alt={r.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-sans text-xs font-semibold">{r.name}</p>
                        <p className="font-sans text-[11px] text-white/50">{r.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {property.reviews.length > 2 && (
                <button
                  onClick={() => setShowAllReviews((v) => !v)}
                  className="font-sans mt-3 text-xs font-medium text-blue-700 hover:underline"
                >
                  {showAllReviews ? "View Less" : "View More"}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right column — sticky contact card */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 rounded-2xl border border-neutral-100 p-5">
            <p className="font-sans text-xs font-semibold text-neutral-500">Contact With Us Now !</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full bg-neutral-100">
                <Image src={property.agent.avatar} alt={property.agent.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-sans text-sm font-semibold text-neutral-900">{property.agent.name}</p>
                <p className="font-sans text-xs text-neutral-500">{property.agent.phone}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href={`tel:${property.agent.phone.replace(/\s/g, "")}`}
                className="font-sans flex flex-1 items-center justify-center gap-1.5 rounded-full border border-neutral-200 py-3 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              <button
                onClick={() => setDialogOpen(true)}
                className="font-sans flex flex-1 items-center justify-center gap-1.5 rounded-full bg-blue-700 py-3 text-xs font-semibold text-white hover:opacity-90"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Send A Message
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related properties */}
      {related.length > 0 && (
        <div className="mt-16 border-t border-neutral-100 pt-12">
          <h2 className="font-display text-4xl leading-[0.9] text-neutral-950 sm:text-5xl">
            EXPLORE OUR
            <br />
            LATEST PROPERTIES
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/property/${p.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="(min-width: 640px) 480px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className="font-display text-2xl text-white">{p.price}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 transition-colors duration-300 group-hover:bg-blue-600">
                  <div>
                    <p className="font-display text-lg text-neutral-900 transition-colors group-hover:text-white">{p.name}</p>
                    <p className="font-sans text-xs text-blue-700 transition-colors group-hover:text-white">Book a call now</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {dialogOpen && (
        <BookingDialog property={property} onClose={() => setDialogOpen(false)} />
      )}
    </div>
  );
}