import { CondensedProjectData } from "../structs/CondensedProjectData";
import { FaArrowTurnUp } from "react-icons/fa6";
import ScrollContainer from "react-indiana-drag-scroll";

interface ProjectsCondensedProps {
  header: String;
  subheader: String;
  //  icon: String;
  background: String;
  data: Array<CondensedProjectData>;
}

export default function ProjectsCondensed(props: ProjectsCondensedProps) {
  return (
    <section
      className="vstack projects-condensed"
      style={{
        width: "100%",
        alignItems: "flex-start",
        backgroundColor: "" + props.background,
      }}
    >
      <h1 style={{ padding: ".2em 1em", paddingTop: ".75em", fontSize: "2em" }}>
        {props.header}
      </h1>
      <h2
        style={{
          padding: "0em 1.2em",
          fontSize: "1.5em",
          fontWeight: 500,
          marginBottom: ".75em",
          marginTop: "-0.2em",
        }}
      >
        {props.subheader}
      </h2>
      <ScrollContainer
        style={{
          display: "flex",
          margin: "0 auto",
          width: "95%",
          justifyContent: "flex-start",
          gap: "1em",
          paddingBottom: "2em",
        }}
      >
        {props.data.map((p: CondensedProjectData, index: number) => {
          return (
            <div
              onClick={() => {
                window.open(p.link);
              }}
              className="vstack"
              style={{
                cursor: "pointer",
                minWidth: "min(75vw, 40em)",
                background: "rgba(255, 255, 255, 0.3)",
                padding: ".5em 1em",
                borderRadius: "1em",
                paddingBottom: "1em",
                justifyContent: "space-around",
                flex: 1,
                maxHeight: "min(90vh, 40em)",
              }}
            >
              <img
                src={"Assets/project-images/" + p.name + ".png"}
                style={{
                  width:
                    p.type === "VIDEO" && p.name !== "relieve360"
                      ? "min(90%, 30em)"
                      : "min(50%, 12em)",
                  objectFit: "contain",
                }}
              />
              <h1
                style={{
                  paddingTop: "0.5em",
                  fontSize: "1.7em",
                  fontWeight: 700,
                  textAlign: "center",
                }}
              >
                {p.title}
              </h1>
              <h2
                style={{
                  fontSize: "1.1em",
                  fontWeight: 200,
                  textAlign: "center",
                  width: "90%",
                }}
              >
                {p.blurb}
              </h2>
              <div
                className="hstack"
                style={{
                  width: "90%",
                  flexWrap: "wrap",
                  gap: "1.5em",
                  paddingBottom: ".5em",
                  marginTop: ".75em",
                }}
              >
                {p.technologies !== undefined
                  ? p.technologies.map((t) => (
                      <img
                        src={"Assets/logos/" + t + ".png"}
                        style={{ height: "3em" }}
                      />
                    ))
                  : ""}
              </div>
              <a style={{ fontSize: "1.2em", marginTop: "1em" }} href={p.link}>
                View Project <FaArrowTurnUp />
              </a>
            </div>
          );
        })}
      </ScrollContainer>
    </section>
  );
}
