import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  careerCategoryLabels,
  careerRoles,
  type CareerCategory,
} from "../data/careers";
import { useI18n } from "../i18n";

type TeamFilter = CareerCategory | "all";
type LocationFilter = "all" | "cn" | "lab";

function initialTeam(): TeamFilter {
  const team = new URLSearchParams(window.location.search).get("team");
  if (team === "product" || team === "engineering" || team === "business" || team === "lab") {
    return team;
  }
  return "all";
}

export default function CareerSearch() {
  const { locale } = useI18n();
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState<TeamFilter>(initialTeam);
  const [location, setLocation] = useState<LocationFilter>("all");

  const teamFilters: TeamFilter[] = ["all", "product", "engineering", "business", "lab"];
  const visible = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return careerRoles.filter((role) => {
      const teamMatch = team === "all" || role.category === team;
      const locationMatch =
        location === "all" ||
        (location === "lab" ? role.lab === true : role.lab !== true);
      if (!teamMatch || !locationMatch) return false;
      if (!normalized) return true;
      return [
        role.title[locale],
        role.focus[locale],
        role.description[locale],
        role.team[locale],
        role.location[locale],
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized);
    });
  }, [locale, location, query, team]);

  const openings = visible.reduce((total, role) => total + role.count, 0);

  return (
    <main id="main" className="career-search-page">
      <section className="container career-search-hero">
        <p>Careers</p>
        <div>
          <h1>{locale === "zh" ? "OxygenAI 的职业机会" : "Careers at OxygenAI"}</h1>
          <span>
            {locale === "zh"
              ? `${visible.length} 个职位方向 · ${openings} 个开放名额`
              : `${visible.length} role directions · ${openings} openings`}
          </span>
        </div>
      </section>

      <section className="container career-search-controls" aria-label={locale === "zh" ? "职位筛选" : "Career filters"}>
        <div className="career-search-teams" role="tablist" aria-label={locale === "zh" ? "团队" : "Teams"}>
          {teamFilters.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={team === item}
              className={team === item ? "active" : ""}
              onClick={() => setTeam(item)}
            >
              {careerCategoryLabels[item][locale]}
            </button>
          ))}
        </div>
        <div className="career-search-tools">
          <label>
            <span className="visually-hidden">{locale === "zh" ? "按地点筛选" : "Filter by location"}</span>
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value as LocationFilter)}
            >
              <option value="all">{locale === "zh" ? "所有地点" : "All locations"}</option>
              <option value="cn">{locale === "zh" ? "CN · 杭州" : "CN · Hangzhou"}</option>
              <option value="lab">{locale === "zh" ? "CN / SG · Lab" : "CN / SG · Lab"}</option>
            </select>
          </label>
          <label className="career-search-input">
            <Search aria-hidden="true" />
            <span className="visually-hidden">{locale === "zh" ? "搜索职位" : "Search roles"}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={locale === "zh" ? "搜索职位" : "Search roles"}
            />
          </label>
        </div>
      </section>

      <section className="container career-search-results" aria-live="polite">
        {visible.map((role) => (
          <a className="career-search-row" href={`/careers/${role.id}/`} key={role.id}>
            <div>
              <h2>{role.title[locale]}</h2>
              <p>{role.focus[locale]}</p>
            </div>
            <span>{role.team[locale]}</span>
            <span>{role.location[locale]}</span>
            <span>{role.count > 1 ? `${role.count} ${locale === "zh" ? "人" : "openings"}` : ""}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
        {visible.length === 0 ? (
          <p className="career-search-empty">
            {locale === "zh" ? "没有匹配的职位。" : "No roles match these filters."}
          </p>
        ) : null}
      </section>
    </main>
  );
}
