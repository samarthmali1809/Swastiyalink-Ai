import { useState } from "react";
import { AvatarOrImage } from "../components/AvatarOrImage";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";

export function OnboardingScreen() {
  const { navigate } = useSwasthya();
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  return (
    <div className="min-h-screen flex flex-col justify-between px-page-margin py-8 bg-surface">
      {/* Top Brand Header & Skip */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shadow-sm shrink-0">
            <span className="material-symbols-outlined text-title-md">health_and_safety</span>
          </div>
          <div>
            <p className="font-headline text-title-md text-on-surface leading-none">
              SwasthyaLink AI
            </p>
            <p className="font-body text-label-sm text-on-surface-variant mt-0.5">
              Your Health, Connected.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("auth")}
          className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface-variant hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
        >
          Skip
        </button>
      </header>

      {/* Onboarding Slides Container */}
      <main className="flex-1 flex flex-col justify-center py-6 gap-6">
        {currentSlide === 0 && (
          <section className="flex flex-col items-center text-center gap-6">
            <div className="w-full rounded-xl bg-surface-container border border-outline p-3 shadow-sm">
              <AvatarOrImage
                src={STITCH_IMAGES.onboardingPaperless}
                alt="Paperless digital hospital admission card"
                fallbackIcon="assignment_ind"
                className="w-full h-56 object-cover rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-2 px-2">
              <span className="mx-auto px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                Paperless Admission
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-surface text-balance">
                Check in without the clipboard
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Complete your hospital admission, medical history, and insurance verification digitally in minutes.
              </p>
            </div>
          </section>
        )}

        {currentSlide === 1 && (
          <section className="flex flex-col items-center text-center gap-6">
            <div className="w-full rounded-xl bg-surface-container border border-outline p-3 shadow-sm">
              <AvatarOrImage
                src={STITCH_IMAGES.onboardingAi}
                alt="Swasthya AI calm glowing assistant orb"
                fallbackIcon="auto_awesome"
                className="w-full h-56 object-cover rounded-lg"
              />
            </div>
            <div className="flex flex-col gap-2 px-2">
              <span className="mx-auto px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                Swasthya AI Companion
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-surface text-balance">
                Understand every prescription
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Ask questions by text or voice to get plain-language clarity on lab reports and doctor-approved care plans.
              </p>
            </div>
          </section>
        )}

        {currentSlide === 2 && (
          <section className="flex flex-col items-center text-center gap-6">
            <div className="w-full rounded-xl bg-surface-container border border-outline p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between bg-surface-container-low rounded-lg p-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md">receipt_long</span>
                  </div>
                  <div className="text-left">
                    <p className="font-title text-title-md text-on-surface">Transparent Billing</p>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      Live insurance &amp; ₹ breakdown
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary-deep">check_circle</span>
              </div>
              <div className="flex items-center justify-between bg-surface-container-low rounded-lg p-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md">task_alt</span>
                  </div>
                  <div className="text-left">
                    <p className="font-title text-title-md text-on-surface">Smooth Discharge</p>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      Doctor-signed summaries in 1 tap
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary-deep">check_circle</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 px-2">
              <span className="mx-auto px-3 py-1 rounded-full bg-accent-container text-on-accent-container font-label text-label-sm">
                Connected Healthcare
              </span>
              <h1 className="font-display text-display-lg-mobile text-on-surface text-balance">
                Calm care from entry to home
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Track your admission, settle bills in rupees, and carry your verified medical records wherever you go.
              </p>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Controls */}
      <footer className="flex flex-col gap-5">
        <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Onboarding progress">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              aria-selected={currentSlide === idx}
              className={`h-2 rounded-full transition-all duration-120 cursor-pointer ${
                currentSlide === idx ? "w-7 bg-primary-deep" : "w-2 bg-outline-variant"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          {currentSlide < totalSlides - 1 ? (
            <button
              type="button"
              onClick={() => setCurrentSlide((s) => Math.min(totalSlides - 1, s + 1))}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <span>Next</span>
              <span className="material-symbols-outlined text-title-md">arrow_forward</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate("auth")}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <span>Get Started</span>
              <span className="material-symbols-outlined text-title-md">arrow_forward</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
