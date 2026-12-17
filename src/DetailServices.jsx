import { useLayoutEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import taxPlanningPhoto from "../assets/detail-service.jpeg";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const FONTS =
  "@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');";

const SERVICE_DETAILS = {
  "tax-planning": {
    title: "Tax Planning",
    description:
      "We help individuals and businesses manage their tax obligations through effective tax planning strategies. By understanding your financial situation and applying the right tax regulations, we help you make informed decisions, minimize tax risks, and ensure tax efficiency while remaining compliant with applicable laws.",
    checklistTitle: "Required Documents",
    checklistNote: "",
    documents: [
      {
        type: "Mandatory",
        name: "Scan of Applicant/Person in Charge ID/Passport/KITAS (Original)",
        info: "Provide a clear scan of the applicant or person in charge identity document.",
      },
      {
        type: "Mandatory",
        name: "Scan of Research Letter of Document Authenticity",
        info: "Include the letter confirming the authenticity of the research documents.",
      },
      {
        type: "Mandatory",
        name: "Scan of Statement Letter to Comply with Applicable Laws and Regulations",
        info: "Include the signed statement confirming compliance with applicable regulations.",
      },
      {
        type: "Mandatory",
        name: "Scan of Research Statement from Higher Education Institution",
        info: "Provide the statement issued by the relevant higher education institution.",
      },
      {
        type: "Tentative",
        name: "Scan of Deed of Establishment of Business Entity",
        info: "Include this when the applicant operates as a registered business entity.",
      },
      {
        type: "Tentative",
        name: "Scan of Research Results",
        info: "Attach research results when they apply to the tax planning request.",
      },
      {
        type: "Tentative",
        name: "Latest financial statements or management accounts",
        info: "Recent financial records may help assess the company's tax position.",
      },
      {
        type: "Tentative",
        name: "Supporting records relevant to the proposed tax plan",
        info: "Other records may be requested depending on the company's situation.",
      },
    ],
  },
  "company-establishment": {
    title: "Company Establishment",
    description:
      "We help you plan an appropriate legal structure and prepare the foundational information for your business. Share your intended activities and ownership goals so our team can discuss the formation process and the next steps with you.",
    checklistTitle: "Information to Prepare",
    checklistNote:
      "This is an initial discussion checklist. The documents needed depend on your company and circumstances.",
    documents: [
      {
        type: "To discuss",
        name: "Preferred company name and intended business activity",
        info: "Share your preferred name and a brief description of the business.",
      },
      {
        type: "To discuss",
        name: "Founder and ownership overview",
        info: "A preliminary overview helps us understand the proposed ownership structure.",
      },
      {
        type: "To discuss",
        name: "Preferred company structure",
        info: "Tell us about the structure you are considering, if you have one in mind.",
      },
      {
        type: "To discuss",
        name: "Business address and contact information",
        info: "Share the planned business location and a primary contact.",
      },
      {
        type: "To discuss",
        name: "Planned operating locations",
        info: "List the locations where you expect the company to operate.",
      },
      {
        type: "To discuss",
        name: "Existing company or partner records, if applicable",
        info: "Bring any relevant records if the business or its founders already operate a company.",
      },
      {
        type: "To discuss",
        name: "Questions about licensing or regulatory needs",
        info: "Note any questions about permits or regulations for your planned activities.",
      },
    ],
  },
};

const makeDiscussionDetail = (title, description, topics) => ({
  title,
  description,
  checklistTitle: "Information to Prepare",
  checklistNote:
    "This is an initial discussion checklist. The information needed depends on your company and circumstances.",
  documents: topics.map((name) => ({
    type: "To discuss",
    name,
    info: "We will confirm whether this information applies to your situation during the consultation.",
  })),
});

const ADDITIONAL_SERVICE_DETAILS = {
  "business-licensing": makeDiscussionDetail(
    "Business Licensing",
    "We help identify the licenses and approvals relevant to your business activities, then organize the next steps for applying or maintaining them.",
    [
      "Description of planned business activities",
      "Planned operating locations",
      "Company and ownership overview, if available",
      "Existing permits or applications, if any",
    ],
  ),
  "contract-review": makeDiscussionDetail(
    "Contract Review",
    "We review commercial agreements to clarify key terms, surface potential risks, and help you understand the decisions involved before signing.",
    [
      "Current draft or signed copy of the agreement",
      "Names and roles of the parties",
      "Your goals and any terms you want us to focus on",
      "Relevant deadline or negotiation context",
    ],
  ),
  "corporate-governance": makeDiscussionDetail(
    "Corporate Governance",
    "We help shape practical governance processes, responsibilities, and company records around how your business makes and documents decisions.",
    [
      "Company structure and ownership overview",
      "Current decision-making roles",
      "Existing governance policies or company resolutions",
      "Governance questions or areas you want to improve",
    ],
  ),
  "intellectual-property": makeDiscussionDetail(
    "Intellectual Property",
    "We help you understand options for protecting the names, creative work, and other intellectual property your business relies on.",
    [
      "Names, logos, or works you want to protect",
      "Information about the creator or current owner",
      "Countries or markets where protection is relevant",
      "Any existing registrations or applications",
    ],
  ),
  "legal-due-diligence": makeDiscussionDetail(
    "Legal Due Diligence",
    "We organize a focused review of relevant legal records and obligations to help you understand issues connected to a transaction or business decision.",
    [
      "Purpose and scope of the proposed review",
      "Company or transaction overview",
      "Relevant contracts and corporate records available",
      "Key questions and target timeline",
    ],
  ),
  "regulatory-advisory": makeDiscussionDetail(
    "Regulatory Advisory",
    "We help translate regulatory questions into practical guidance for your business activities, locations, and plans.",
    [
      "Description of business activities",
      "Locations or jurisdictions involved",
      "Specific regulatory questions or notices",
      "Relevant permits and expected timelines",
    ],
  ),
  "tax-compliance": makeDiscussionDetail(
    "Tax Compliance",
    "We help organize recurring tax obligations and filing processes so your team can manage reporting with clear records and timelines.",
    [
      "Company and taxpayer overview",
      "Tax periods and filing obligations you want to discuss",
      "Available financial or accounting records",
      "Recent filings or tax correspondence, if any",
    ],
  ),
  "tax-audit-assistance": makeDiscussionDetail(
    "Tax Audit Assistance",
    "We help you prepare for tax audit discussions, organize supporting records, and understand the response process.",
    [
      "Audit notice or request received",
      "Response deadlines stated in the notice",
      "Relevant tax returns and supporting records",
      "Previous correspondence about the audit",
    ],
  ),
  "transaction-tax-review": makeDiscussionDetail(
    "Transaction Tax Review",
    "We help assess tax considerations connected to a proposed transaction, restructure, investment, or acquisition before key decisions are finalized.",
    [
      "Summary of the proposed transaction",
      "Entities and locations involved",
      "Draft transaction documents, if available",
      "Expected decision and completion dates",
    ],
  ),
  "tax-dispute-support": makeDiscussionDetail(
    "Tax Dispute Support",
    "We help organize the facts and records relevant to a tax dispute and discuss a clear response strategy with you.",
    [
      "Assessment, notice, or correspondence received",
      "Response or appeal deadlines",
      "Relevant tax filings and calculations",
      "Supporting records and prior responses, if any",
    ],
  ),
  "compliance-framework": makeDiscussionDetail(
    "Compliance Framework",
    "We help organize responsibilities, policies, and everyday processes into a compliance framework suited to your business operations.",
    [
      "Business activities and company structure",
      "Existing policies or internal procedures",
      "Roles responsible for compliance tasks",
      "Current concerns or areas to strengthen",
    ],
  ),
  "regulatory-reporting": makeDiscussionDetail(
    "Regulatory Reporting",
    "We help clarify reporting obligations, organize the information needed for submissions, and plan around relevant deadlines.",
    [
      "Reports or submissions you want to discuss",
      "Applicable reporting periods and deadlines",
      "Available source records and prior submissions",
      "Teams or contacts responsible for the information",
    ],
  ),
  "risk-monitoring": makeDiscussionDetail(
    "Risk Monitoring",
    "We help identify regulatory changes and potential compliance gaps relevant to your operations, then discuss a practical monitoring process.",
    [
      "Business activities and operating locations",
      "Existing risk register or compliance process",
      "Regulatory areas you want to monitor",
      "Preferred reporting or review cadence",
    ],
  ),
};

// Replace this sample number with your WhatsApp number in international format.
const WHATSAPP_PHONE = "6289678712427";

export default function DetailServices() {
  const { serviceSlug } = useParams();
  const service =
    SERVICE_DETAILS[serviceSlug] || ADDITIONAL_SERVICE_DETAILS[serviceSlug];

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceSlug]);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#faf4ee] font-['Inter'] text-[#351e13]">
        <Header activeSection="home" variant="brand" />
        <main className="mx-auto max-w-[1200px] px-5 py-20 text-center sm:px-8">
          <h1 className="font-['Barlow_Condensed'] text-3xl font-bold uppercase">
            Service not found
          </h1>
          <Link
            to="/#services"
            className="mt-6 inline-block text-sm text-[#d45f00] transition hover:text-[#351e13]"
          >
            Back to services
          </Link>
        </main>
        <Footer logoSrc="../assets/senopati-logo.jpeg" variant="light" />
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    "Hello Senopati, I would like to consult about " + service.title + ".",
  );
  const whatsappUrl =
    "https://wa.me/" + WHATSAPP_PHONE + "?text=" + whatsappMessage;

  return (
    <div className="min-h-screen bg-[#faf4ee] font-['Inter'] text-[#351e13] antialiased">
      <style>{FONTS}</style>
      <Header activeSection="home" variant="brand" />

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        <Link
          to="/#services"
          className="inline-flex items-center gap-2 text-[12px] font-bold text-[#f36d00] transition-colors hover:text-[#d45f00] sm:text-[13px] lg:text-[14px]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to services
        </Link>

        <section className="mt-5 grid items-center gap-6 sm:mt-7 sm:grid-cols-[minmax(190px,0.72fr)_1.28fr] sm:gap-8 lg:gap-10">
          <img
            src={taxPlanningPhoto}
            alt={service.title + " service"}
            className="h-[150px] w-full rounded-xl object-cover shadow-sm ring-1 ring-[#4a2b1b]/15 sm:h-[145px] md:h-[160px] lg:h-[175px]"
          />
          <div>
            <h1 className="font-['Barlow_Condensed'] text-2xl font-semibold uppercase tracking-wide sm:text-[27px]">
              {service.title}
            </h1>
            <p className="mt-2 max-w-[700px] text-[11px] leading-[1.7] text-[#715847] sm:text-xs">
              {service.description}
            </p>
          </div>
        </section>

        <section className="mt-8 sm:mt-10 lg:mt-12">
          <h2 className="text-center font-['Barlow_Condensed'] text-xl font-bold uppercase tracking-wide sm:text-2xl">
            {service.checklistTitle}
          </h2>
          {service.checklistNote && (
            <p className="mx-auto mt-2 max-w-2xl text-center text-[10px] leading-5 text-[#715847]">
              {service.checklistNote}
            </p>
          )}

          <div className="mt-5 overflow-x-auto rounded-lg border border-[#4a2b1b]/20 bg-white/80 shadow-sm sm:mt-6">
            <table className="w-full min-w-[660px] border-collapse text-left text-[10px]">
              <thead>
                <tr className="border-b border-[#4a2b1b]/15 text-[9px] font-medium uppercase tracking-wide text-[#715847]">
                  <th className="w-12 px-3 py-2.5 sm:px-4">No</th>
                  <th className="w-24 px-2 py-2.5 sm:w-28 sm:px-3">Type</th>
                  <th className="px-2 py-2.5 sm:px-3">Requirement name</th>
                  <th className="w-20 px-2 py-2.5 text-center sm:w-24 sm:px-3">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {service.documents.map((document, index) => (
                  <tr
                    key={document.name}
                    className="border-b border-[#4a2b1b]/15 last:border-0"
                  >
                    <td className="px-3 py-2.5 text-center text-[#351e13] sm:px-4">
                      {index + 1}
                    </td>
                    <td className="px-2 py-2.5 sm:px-3">
                      <span
                        className={
                          "inline-flex rounded-md px-2 py-1 text-[9px] " +
                          (document.type === "Mandatory"
                            ? "bg-[#f36d00] text-white"
                            : "bg-[#eee8e1] text-[#715847]")
                        }
                      >
                        {document.type}
                      </span>
                    </td>
                    <td className="px-2 py-2.5 leading-4 text-[#3b2619] sm:px-3">
                      {document.name}
                    </td>
                    <td className="px-2 py-2.5 text-center sm:px-3">
                      <button
                        type="button"
                        title={document.info}
                        aria-label={"Info: " + document.name}
                        className="inline-flex items-center gap-1 rounded-md border border-[#4a2b1b]/20 px-2 py-1 text-[9px] text-[#d45f00] transition hover:border-[#f36d00] hover:bg-[#fff3e8]"
                      >
                        <Info
                          className="h-3 w-3 text-[#f36d00]"
                          aria-hidden="true"
                        />
                        Info
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex min-w-[660px] items-center justify-between border-t border-[#4a2b1b]/15 px-3 py-2 text-[9px] text-[#715847] sm:px-4">
              <span>
                Showing {service.documents.length} of {service.documents.length}{" "}
                requirements
              </span>
              <span>◷ Last updated: Today</span>
            </div>
          </div>

          <div className="mt-8 flex justify-center sm:mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-1 bg-[#f36d00] px-6 font-['Barlow_Condensed'] text-[15px] font-semibold uppercase tracking-wide text-white transition hover:bg-[#d95f00] border-0 rounded-md shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#f36d00]/50"
            >
              Consultation
              <FontAwesomeIcon
                icon={faWhatsapp}
                className="h-12 w-12"
                aria-hidden="true"
                size="lg"
              />
            </a>
          </div>
        </section>
      </main>

      <Footer logoSrc="../assets/senopati-logo.png" variant="light" />
    </div>
  );
}
