# FURNISHARE --- Project Roadmap

## Goal

Deliver a professional, responsive, cloud-hosted marketplace with clear
renter and asset-owner journeys, then progressively activate secure
backend and operational workflows.

## Guiding principles

Preserve the approved concept and brand. Build in phases. Prioritize
user journeys over feature count. Do not activate unapproved commercial
policies. Distinguish demo content from live data. Never claim an
integration is complete until tested end-to-end.

## Phase 0 --- Product decisions and cloud setup

**Deliverables** - Connect GitHub repository, cloud development
environment, and deployment project. - Review project documentation. -
Confirm initial site language (Indonesian recommended; bilingual only if
requested). - Decide whether public browsing is allowed without login. -
Record unresolved business rules.

**Business decisions needed before production** - Rental prices, billing
rules, duration limits. - Deposit/security policy, if any. - Delivery
and pickup pricing. - Inspection window and mismatch resolution. -
Cancellation/refund policy. - Late return and damage policy. - Titip
Sewa revenue share and Titip Jual commission. - Settlement timing. -
Repair, maintenance, and storage responsibilities. - Asset acceptance
criteria. - Payment methods and verification workflow.

**Exit criteria:** repository and cloud deployment are connected;
assumptions are documented.

## Phase 1 --- Design system and frontend foundation

**Deliverables:** design tokens, reusable components, responsive page
shell, header, navigation, footer, and homepage visual direction.

**Exit criteria:** locked brand colors and typography are consistent;
desktop/mobile layouts work; keyboard focus and basic accessibility are
present.

## Phase 2 --- Public discovery experience

**Deliverables:** homepage, Business Needs Selection, category browsing,
Sewa catalog, search/filter/sort, product details, How It Works, Titip
Aset information.

**Exit criteria:** Business Needs Selection opens relevant
recommendations; Sewa opens the full catalog; recommendations do not
lock users into packages; demo/live data is clearly distinguished.

## Phase 3 --- Renter request flow

**Deliverables:** product selection/request summary, rental duration,
request form, server-side validation, submission confirmation/reference,
admin-visible request, manual WhatsApp follow-up link if useful.

**Exit criteria:** renter can submit a request; no payment is requested
at submission; confirmation explains availability and quote follow-up.

## Phase 4 --- Asset owner flow

**Deliverables:** asset registration, image upload, Titip Sewa/Titip
Jual choice, submission receipt, admin preliminary review queue,
inspection and agreement status tracking.

**Exit criteria:** submission is not auto-approved; physical inspection
and agreement are required before pickup/listing.

## Phase 5 --- Backend, authentication, and admin

**Deliverables:** Supabase schema/migrations, authentication, role
model, RLS, product/category management, asset review and inspection,
rental request management, agreements, transactions, secure storage.

**Exit criteria:** role boundaries tested; private records protected;
admin operations require verified authorization; secrets remain
server-side.

## Phase 6 --- Delivery, inspection, payment, rental lifecycle

**Deliverables:** delivery scheduling, customer inspection/approval
record, payment status workflow, handover, rental activation, extension,
return scheduling, return inspection.

**Exit criteria:** payment cannot become due at initial submission;
payment is enabled only after delivery inspection and approval;
lifecycle and exception cases follow approved policy.

## Phase 7 --- Consignment transactions and settlement

**Deliverables:** Titip Sewa and Titip Jual transaction tracking,
agreement-based commission/revenue-share calculations, owner settlement
records and history.

**Exit criteria:** amounts derive from signed agreements; gross amount,
owner share, and platform share are distinct and auditable.

## Phase 8 --- QA and launch

**Deliverables:** route/form tests, Owner and Renter journey tests,
admin authorization tests, responsive/accessibility review,
performance/security checks, production deployment, domain, operational
handover.

**Exit criteria:** no dead primary actions; no critical security issues;
demo data removed or clearly separated; approved policies published;
backup/monitoring documented.

## Recommended MVP priority

1.  Homepage and design system.
2.  Sewa catalog and product detail.
3.  Business Needs Selection.
4.  Rental request submission without online payment.
5.  Titip Aset submission.
6.  Basic protected admin review.

Defer payment gateway automation, owner settlement automation, complex
logistics management, and advanced analytics until the core journeys and
business policies are validated.
