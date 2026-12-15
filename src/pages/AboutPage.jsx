import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("aboutIntroTitle")}</h1>
          <p>{t("aboutIntroDesc")}</p>
        </div>
        <Link to="/members" className="btn btn-white">{t("meetTeamBtn")}</Link>
      </section>

      <section className="grid-2" style={{ marginBottom: "22px" }}>
        <article className="card">
          <span className="badge">{t("ourMission")}</span>
          <h3>{t("missionTitle")}</h3>
          <p>{t("missionDesc")}</p>
        </article>
        <article className="card">
          <span className="badge badge-teal">{t("ourVision")}</span>
          <h3>{t("visionTitle")}</h3>
          <p>{t("visionDesc")}</p>
        </article>
      </section>

      <section className="panel" style={{ marginBottom: "22px" }}>
        <div className="panel-header">
          <div>
            <h2>{t("tracksSectionTitle")}</h2>
            <p>{t("tracksSectionSub")}</p>
          </div>
        </div>
        <div className="grid-4">
          <article className="card">
            <span className="badge">{t("trackBadge1")}</span>
            <h3>{t("track1Title")}</h3>
            <p>{t("aboutTrack1Desc")}</p>
          </article>
          <article className="card">
            <span className="badge badge-teal">{t("trackBadge2")}</span>
            <h3>{t("track3Title")}</h3>
            <p>{t("aboutTrack2Desc")}</p>
          </article>
          <article className="card">
            <span className="badge">{t("trackBadge3")}</span>
            <h3>{t("aboutTrack3Title")}</h3>
            <p>{t("aboutTrack3Desc")}</p>
          </article>
          <article className="card">
            <span className="badge badge-teal">{t("trackBadge4")}</span>
            <h3>{t("aboutTrack4Title")}</h3>
            <p>{t("aboutTrack4Desc")}</p>
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>{t("workflowTitle")}</h2>
            <p>{t("workflowSub")}</p>
          </div>
          <Link to="/register" className="btn btn-primary btn-sm">{t("joinEventCta")}</Link>
        </div>
        <div className="grid-3">
          <div className="card">
            <span className="badge">{t("step1Badge")}</span>
            <h3>{t("step1Title")}</h3>
            <p>{t("step1Desc")}</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">{t("step2Badge")}</span>
            <h3>{t("step2Title")}</h3>
            <p>{t("step2Desc")}</p>
          </div>
          <div className="card">
            <span className="badge">{t("step3Badge")}</span>
            <h3>{t("step3Title")}</h3>
            <p>{t("step3Desc")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
