/**
 * Rendering helpers for index.html and cv.html from window.PORTFOLIO_DATA.
 * Uses explicit DOM element creation for clean, maintainable templating.
 */
(function () {
  "use strict";

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === "className") {
          node.className = val;
        } else if (key === "text") {
          node.textContent = val;
        } else if (key.startsWith("data-")) {
          node.setAttribute(key, val);
        } else if (key === "ariaPressed") {
          node.setAttribute("aria-pressed", String(val));
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (child) {
        if (child === null || child === undefined) return;
        if (typeof child === "string") {
          node.appendChild(document.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function createDiagramSvg(type) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 360 88");
    svg.setAttribute("class", "plate-diagram");
    svg.setAttribute("aria-hidden", "true");

    function svgEl(name, attrs, text) {
      var n = document.createElementNS(ns, name);
      Object.keys(attrs || {}).forEach(function (k) {
        n.setAttribute(k, String(attrs[k]));
      });
      if (text) n.textContent = text;
      return n;
    }

    if (type === "hmm") {
      [20, 140, 260].forEach(function (x, idx) {
        var labels = ["Token Seq", "HMM States", "DB Schema"];
        var fill = idx === 1 ? "#1D4ED8" : "#0F296B";
        svg.appendChild(svgEl("rect", { x: x, y: 20, width: 82, height: 42, rx: 4, fill: fill, stroke: "#60A5FA", "stroke-width": 1.2 }));
        svg.appendChild(svgEl("text", { x: x + 41, y: 45, "text-anchor": "middle", fill: "#FFFFFF", "font-family": "monospace", "font-size": 10.5 }, labels[idx]));
      });
      svg.appendChild(svgEl("line", { x1: 102, y1: 41, x2: 140, y2: 41, stroke: "#93C5FD", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("line", { x1: 222, y1: 41, x2: 260, y2: 41, stroke: "#93C5FD", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("text", { x: 180, y: 80, "text-anchor": "middle", fill: "#93C5FD", "font-family": "monospace", "font-size": 9 }, "P(state | observation) · Probabilistic Extraction"));
    } else if (type === "nlidb") {
      var stages = ["Lexical", "Syntax", "Semantic", "SQL"];
      stages.forEach(function (label, i) {
        var x = 10 + i * 88;
        svg.appendChild(svgEl("rect", { x: x, y: 22, width: 74, height: 36, rx: 3, fill: i === 2 ? "#1D4ED8" : "#0F296B", stroke: "#93C5FD", "stroke-width": 1.1 }));
        svg.appendChild(svgEl("text", { x: x + 37, y: 44, "text-anchor": "middle", fill: "#FFFFFF", "font-family": "monospace", "font-size": 10 }, label));
        if (i < 3) {
          svg.appendChild(svgEl("line", { x1: x + 74, y1: 40, x2: x + 88, y2: 40, stroke: "#60A5FA", "stroke-width": 1.4 }));
        }
      });
      svg.appendChild(svgEl("text", { x: 180, y: 78, "text-anchor": "middle", fill: "#93C5FD", "font-family": "monospace", "font-size": 9 }, "Ambiguity · Modifier Attachment · Schema Portability"));
    } else if (type === "j2ee") {
      var tiers = [
        { y: 8, label: "Presentation Tier — JSP / JSF / HTML", fill: "#0F296B" },
        { y: 34, label: "Business & ORM Tier — Java J2EE / Hibernate", fill: "#1D4ED8" },
        { y: 60, label: "Persistence Tier — Oracle SQL/PLSQL & IBM DB2", fill: "#0A183D" }
      ];
      tiers.forEach(function (t) {
        svg.appendChild(svgEl("rect", { x: 24, y: t.y, width: 312, height: 22, rx: 3, fill: t.fill, stroke: "#60A5FA", "stroke-width": 1 }));
        svg.appendChild(svgEl("text", { x: 180, y: t.y + 14.5, "text-anchor": "middle", fill: "#FFFFFF", "font-family": "monospace", "font-size": 10 }, t.label));
      });
    } else {
      var pillars = ["CSE Core", "Java & OOP", "DBMS / OS", "Technoblaze"];
      pillars.forEach(function (p, i) {
        var x = 14 + i * 86;
        svg.appendChild(svgEl("rect", { x: x, y: 18, width: 74, height: 48, rx: 3, fill: i % 2 === 0 ? "#0F296B" : "#1D4ED8", stroke: "#93C5FD", "stroke-width": 1.1 }));
        svg.appendChild(svgEl("text", { x: x + 37, y: 46, "text-anchor": "middle", fill: "#FFFFFF", "font-family": "monospace", "font-size": 9.5 }, p));
      });
      svg.appendChild(svgEl("text", { x: 180, y: 82, "text-anchor": "middle", fill: "#93C5FD", "font-family": "monospace", "font-size": 9 }, "Marian · MESITAM · Edge · Yqube (2012–Present)"));
    }

    return svg;
  }

  function renderHome(data) {
    // Hero stats
    var statsRoot = document.getElementById("hero-stats");
    if (statsRoot) {
      statsRoot.replaceChildren.apply(
        statsRoot,
        data.hero.highlights.map(function (item) {
          return el("div", { className: "stat-tile" }, [
            el("div", { className: "stat-value", text: item.value }),
            el("div", { className: "stat-label", text: item.label })
          ]);
        })
      );
    }

    // Anchor strip
    var anchorRoot = document.getElementById("anchor-strip");
    if (anchorRoot) {
      anchorRoot.replaceChildren.apply(
        anchorRoot,
        data.anchorStrip.map(function (item) {
          return el("div", { className: "anchor-item" }, [
            el("div", { className: "anchor-period", text: item.period }),
            el("div", { className: "anchor-title", text: item.title }),
            el("div", { className: "anchor-role", text: item.role })
          ]);
        })
      );
    }

    // Work cards
    var workRoot = document.getElementById("work-grid");
    if (workRoot) {
      workRoot.replaceChildren.apply(
        workRoot,
        data.work.map(function (item) {
          var plateContent = item.screenshot
            ? el("img", {
                src: item.screenshot,
                alt: item.title + " preview",
                loading: "lazy"
              })
            : createDiagramSvg(item.diagramType);

          var plate = el("div", { className: "work-plate" }, [
            el("div", { className: "work-plate-top" }, [
              el("span", { className: "plate-index", text: item.artifactLabel }),
              el("span", { className: "plate-badge", text: item.category })
            ]),
            plateContent
          ]);

          var actions = [
            el("button", {
              type: "button",
              className: "btn btn-primary btn-sm",
              "data-open-work": item.id,
              text: "Read Full Brief"
            })
          ];

          if (item.links && item.links.paperUrl) {
            actions.push(
              el("a", {
                href: item.links.paperUrl,
                className: "btn btn-secondary btn-sm",
                target: "_blank",
                rel: "noopener noreferrer",
                text: "View Paper"
              })
            );
          }

          if (item.links && item.links.repoUrl) {
            actions.push(
              el("a", {
                href: item.links.repoUrl,
                className: "btn btn-secondary btn-sm",
                target: "_blank",
                rel: "noopener noreferrer",
                text: "Source Repository"
              })
            );
          }

          var card = el(
            "article",
            {
              className: "work-card reveal",
              "data-category": item.category
            },
            [
              plate,
              el("div", { className: "work-body" }, [
                el("div", { className: "work-meta" }, [
                  el("span", { text: item.index + " · " + item.year }),
                  el("span", { text: item.venue })
                ]),
                el("h3", { className: "work-title", text: item.title }),
                el("p", { className: "work-summary", text: item.shortSummary }),
                el("div", { className: "work-facts" }, [
                  el("p", { className: "work-fact" }, [
                    el("strong", { text: "Contribution: " }),
                    item.contribution
                  ]),
                  el("p", { className: "work-fact" }, [
                    el("strong", { text: "Outcome: " }),
                    item.outcome
                  ])
                ]),
                el(
                  "div",
                  { className: "tag-row" },
                  item.stack.map(function (t) {
                    return el("span", { className: "tag", text: t });
                  })
                ),
                el("div", { className: "work-actions" }, actions)
              ])
            ]
          );
          return card;
        })
      );
    }

    // About paragraphs & principles
    var aboutCopy = document.getElementById("about-paragraphs");
    if (aboutCopy) {
      var nodes = data.about.paragraphs.map(function (p) {
        return el("p", { text: p });
      });
      var langRow = el("div", { className: "language-pill-row" }, [
        el("span", { className: "language-label", text: "Languages:" })
      ].concat(
        data.person.languages.map(function (lang) {
          return el("span", { className: "dark-pill", text: lang });
        })
      ));
      nodes.push(langRow);
      aboutCopy.replaceChildren.apply(aboutCopy, nodes);
    }

    var principlesRoot = document.getElementById("about-principles");
    if (principlesRoot) {
      principlesRoot.replaceChildren.apply(
        principlesRoot,
        data.about.principles.map(function (pr) {
          return el("div", { className: "principle-card reveal" }, [
            el("h3", { className: "principle-title", text: pr.title }),
            el("p", { className: "principle-detail", text: pr.detail })
          ]);
        })
      );
    }

    // Skills
    var skillsRoot = document.getElementById("skills-grid");
    if (skillsRoot) {
      skillsRoot.replaceChildren.apply(
        skillsRoot,
        data.skillGroups.map(function (group) {
          return el("section", { className: "skill-card reveal" }, [
            el("div", { className: "skill-card-head" }, [
              el("h3", { className: "skill-card-title", text: group.category }),
              el("span", { className: "skill-index", text: group.index })
            ]),
            el("p", { className: "skill-desc", text: group.description }),
            el(
              "ul",
              { className: "skill-list" },
              group.items.map(function (item) {
                return el("li", { className: "skill-row" }, [
                  el("span", { className: "skill-name", text: item.name }),
                  el("span", { className: "skill-note", text: item.note })
                ]);
              })
            )
          ]);
        })
      );
    }

    // Experience timeline
    var expRoot = document.getElementById("experience-timeline");
    if (expRoot) {
      expRoot.replaceChildren.apply(
        expRoot,
        data.experience.map(function (exp) {
          return el("li", { className: "timeline-item reveal" }, [
            el("div", { className: "timeline-top" }, [
              el("span", { className: "timeline-period", text: exp.period }),
              el("span", { className: "timeline-type", text: exp.type })
            ]),
            el("h4", { className: "timeline-role", text: exp.role }),
            el("div", { className: "timeline-org", text: exp.organization + " · " + exp.location }),
            el("p", { className: "timeline-summary", text: exp.summary })
          ]);
        })
      );
    }

    // Education
    var eduRoot = document.getElementById("education-list");
    if (eduRoot) {
      eduRoot.replaceChildren.apply(
        eduRoot,
        data.education.map(function (ed) {
          return el("li", { className: "edu-card reveal" }, [
            el("div", null, [
              el("div", { className: "edu-degree", text: ed.degree + " (" + ed.year + ")" }),
              el("div", { className: "edu-inst", text: ed.institution })
            ]),
            el("span", { className: "edu-score", text: ed.score })
          ]);
        })
      );
    }

    // Certifications
    var certRoot = document.getElementById("certifications-list");
    if (certRoot) {
      certRoot.replaceChildren.apply(
        certRoot,
        data.certifications.map(function (cert) {
          return el("li", { className: "cert-item reveal" }, [
            el("span", { className: "cert-badge", text: cert.badge }),
            el("div", { className: "cert-title", text: cert.title }),
            el("div", { className: "cert-issuer", text: cert.issuer })
          ]);
        })
      );
    }

    // GATE history table
    var gateRoot = document.getElementById("gate-table-body");
    if (gateRoot) {
      gateRoot.replaceChildren.apply(
        gateRoot,
        data.gateHistory.map(function (row) {
          return el("tr", null, [
            el("td", { text: row.year }),
            el("td", { text: row.score }),
            el("td", { text: "AIR " + row.air })
          ]);
        })
      );
    }

    // Optional social/profile links in Contact card
    var profilesRoot = document.getElementById("contact-profiles");
    if (profilesRoot) {
      var activeProfiles = (data.person.profiles || []).filter(function (p) {
        return Boolean(p.url);
      });
      if (activeProfiles.length === 0) {
        profilesRoot.hidden = true;
      } else {
        profilesRoot.hidden = false;
        profilesRoot.replaceChildren(
          el("span", { className: "contact-label", text: "Academic & Code Profiles" }),
          el(
            "div",
            { className: "btn-group" },
            activeProfiles.map(function (p) {
              return el("a", {
                href: p.url,
                className: "btn btn-dark-ghost btn-sm",
                target: "_blank",
                rel: "noopener noreferrer",
                text: p.label
              });
            })
          )
        );
      }
    }
  }

  function renderCv(data) {
    var expRoot = document.getElementById("cv-experience");
    if (expRoot) {
      expRoot.replaceChildren.apply(
        expRoot,
        data.experience.map(function (exp) {
          return el("li", { className: "timeline-item" }, [
            el("div", { className: "timeline-top" }, [
              el("span", { className: "timeline-period", text: exp.period }),
              el("span", { className: "timeline-type", text: exp.type })
            ]),
            el("div", { className: "timeline-role", text: exp.role }),
            el("div", { className: "timeline-org", text: exp.organization + " · " + exp.location }),
            el("p", { className: "timeline-summary", text: exp.summary })
          ]);
        })
      );
    }

    var eduRoot = document.getElementById("cv-education");
    if (eduRoot) {
      eduRoot.replaceChildren.apply(
        eduRoot,
        data.education.map(function (ed) {
          return el("li", { className: "edu-card" }, [
            el("div", null, [
              el("div", { className: "edu-degree", text: ed.degree + " (" + ed.year + ")" }),
              el("div", { className: "edu-inst", text: ed.institution })
            ]),
            el("span", { className: "edu-score", text: ed.score })
          ]);
        })
      );
    }

    var pubRoot = document.getElementById("cv-publications");
    if (pubRoot) {
      var pubs = data.work.filter(function (w) {
        return w.category === "Research";
      });
      pubRoot.replaceChildren.apply(
        pubRoot,
        pubs.map(function (p) {
          return el("li", { className: "cert-item" }, [
            el("span", { className: "cert-badge", text: p.year + " · " + p.venue }),
            el("div", { className: "cert-title", text: p.title }),
            el("div", { className: "cert-issuer", text: p.shortSummary })
          ]);
        })
      );
    }

    var certRoot = document.getElementById("cv-certifications");
    if (certRoot) {
      certRoot.replaceChildren.apply(
        certRoot,
        data.certifications.map(function (c) {
          return el("li", { className: "cert-item" }, [
            el("span", { className: "cert-badge", text: c.badge }),
            el("div", { className: "cert-title", text: c.title }),
            el("div", { className: "cert-issuer", text: c.issuer })
          ]);
        })
      );
    }

    var skillsRoot = document.getElementById("cv-skills");
    if (skillsRoot) {
      skillsRoot.replaceChildren.apply(
        skillsRoot,
        data.skillGroups.map(function (g) {
          return el("div", { className: "cert-item" }, [
            el("span", { className: "cert-badge", text: g.category }),
            el("div", {
              className: "cert-issuer",
              text: g.items
                .map(function (i) {
                  return i.name;
                })
                .join(" · ")
            })
          ]);
        })
      );
    }

    var gateRoot = document.getElementById("cv-gate-body");
    if (gateRoot) {
      gateRoot.replaceChildren.apply(
        gateRoot,
        data.gateHistory.map(function (row) {
          return el("tr", null, [
            el("td", { text: row.year }),
            el("td", { text: row.score }),
            el("td", { text: "AIR " + row.air })
          ]);
        })
      );
    }
  }

  window.PORTFOLIO_RENDER = {
    renderHome: renderHome,
    renderCv: renderCv
  };
})();
