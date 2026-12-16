// Minimal lightweight interactions for ADIA Lab template
document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation menu toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const siteNav = document.getElementById('site-nav');

  if (mobileToggle && siteNav) {
    mobileToggle.addEventListener('click', () => {
      siteNav.classList.toggle('mobile-active');
      const isExpanded = siteNav.classList.contains('mobile-active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close mobile nav when clicking a link
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('mobile-active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-speaker-dialog]').forEach(button => {
    const dialogId = button.getAttribute('data-speaker-dialog');
    const dialog = dialogId ? document.getElementById(dialogId) : null;

    if (!dialog || typeof dialog.showModal !== 'function') {
      return;
    }

    button.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.speaker-dialog-close')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  const presentationDialog = document.getElementById('presentation-dialog');
  if (presentationDialog && typeof presentationDialog.showModal === 'function') {
    const setChemicalSubscripts = (element, text) => {
      element.replaceChildren();
      const formulaPattern = /(CO2|H2O|N2|O2|CH4|NH3)/gi;
      let previousIndex = 0;

      for (const match of text.matchAll(formulaPattern)) {
        if (match.index > previousIndex) {
          element.append(document.createTextNode(text.slice(previousIndex, match.index)));
        }

        element.append(document.createTextNode(match[0].slice(0, -1)));
        const subscript = document.createElement('sub');
        subscript.textContent = match[0].slice(-1);
        element.append(subscript);
        previousIndex = match.index + match[0].length;
      }

      if (previousIndex < text.length) {
        element.append(document.createTextNode(text.slice(previousIndex)));
      }
    };

    const presentationAbstracts = {
      'saloni-shah': `While market-based funding kickstarted Carbon Dioxide Removal (CDR), it cannot sustain gigaton scale. Concentrated corporate buyer demand, high perceived risk, lack of permitting and policy clarity, and missing physical, economic, social, and liability infrastructure create an acute funding and development gap between early-stage and larger-scale investment. Because CDR pathways vary sharply in durability, supply chains, energy requirements, deployment models, and enabling conditions, no single financing mechanism fits all. This presentation proposes a sequenced public-private funding architecture that matches financial instruments to technological and institutional readiness, including public ownership of shared infrastructure, pooled procurement funds, green bonds, financial intermediaries, and a transition corporation with state matching.`,
      'matt-timmins': `Scaling novel CDR from roughly 2 MtCO2 per year to gigatonnes rests on policy and finance decisions worth billions. Current integrated assessment models and cost curves chase single “optimal” numbers and omit buyer certainty, lender risk appetite, verification stringency, and social licence. ClimateNiche CIC has built an open-source agent-based model that simulates developers, buyers, lenders, communities, standards bodies, and government as interacting actors. The presentation demonstrates a live decision-support framework for testing policy sequences and co-producing future versions with developers, buyers, financiers, communities, policymakers, and verifiers.`,
      'mike-robinson': `Despite over a decade of lobbying Congress, the United States still lacks a statutory Net Zero target or a price on carbon, let alone a compliance market for CDR. Big policy changes often begin at the state and provincial level before adoption nationally. This presentation outlines a pathway to building a North American emissions trading and compliance market one state and province at a time.`,
      'erika-la-plante': `Marine carbon dioxide removal could contribute to gigaton-scale carbon management, but deployment requires verifiable removal quantification and evidence that discharge does not harm marine ecosystems. This presentation describes an MRV and environmental-safety framework for the Equatic process, developed through pilots and informing a larger plant in Singapore. Removal is quantified from influent, retained solids, and effluent, while toxicity tests evaluate potential effects of discharge. The results support direct measurement, hypothesis-driven ecotoxicology, permitting, and confidence in ocean-based CDR.`,
      'sichi-li': `The long-term viability of aminopolymer-based sorbents for direct air capture depends on their resistance to degradation under repeated adsorption–desorption cycles. This presentation integrates experimental characterization, molecular simulations, and kinetic modeling to understand oxidative degradation. It examines the effects of CO2 on oxidation chemistry and polymer mobility, the relative roles of oxygen transport and reaction kinetics, and a kinetic framework that extrapolates accelerated aging toward process-relevant operating conditions.`,
      'jennifer-wade-session4': `Moisture-swing sorbents release CO2 when hydrated, providing a direct air capture pathway that avoids high-temperature regeneration. Vacuum moisture swing applies this concept by stripping CO2 from an anion-exchange resin with low-pressure water vapor at near-ambient temperature. A dynamic cyclic model parameterized with measured isotherms and kinetics shows potential productivity comparable to or exceeding leading thermally regenerated sorbent processes. The presentation also examines operating costs, water recovery, electricity carbon intensity, and the experimental validation needed at scale.`,
      'keju-an': `Solid-sorbent direct air capture systems experience substantial variation in productivity and energy demand as ambient temperature, humidity, and electricity conditions change. This presentation describes a physics-informed dynamic reduced-order model for temperature-vacuum swing adsorption that captures CO2-H2O co-adsorption, adsorption–desorption kinetics, and cycle-to-cycle sorbent-state memory. The workflow combines cycle-resolved simulation, a neural-network surrogate, and model predictive control to evaluate adaptive operating strategies under variable ambient and electricity conditions.`,
      'albert-pujol': `This presentation examines the integration of absorption-based direct air capture into data-center cooling systems.`,
      'florian-chimani': `Total energy demand of around 2,000 kWh per tonne of CO2 is widely regarded as the benchmark for mature direct air capture. This presentation reports more than 4,000 hours of field operation in ambient temperatures ranging from −10°C to 38°C. It traces Kelvin’s development from laboratory CO2/H2O adsorption, kinetics, and sorbent qualification through research units and commercial systems, with lessons on water management, sorbent degradation, process emissions, laboratory reliability, and de-risking scale-up.`,
      'justin-flory-session': `Direct air capture technologies remain constrained by high energy demand and cost. This presentation highlights a moisture-driven DAC platform that passively captures CO2 using anion-exchange sorbents and recovers concentrated CO2 for direct use in cyanobacteria or microalgae cultivation or for compression and sequestration. The presentation covers wind-tunnel and pilot-scale results, cultivation performance, long-term durability challenges, techno-economic analysis, and life-cycle assessment.`,
      'jasper-wong': `Airhive is a direct air capture company founded in 2022 that is developing fluidized lime-sorbent technology for clean industry and carbon-credit applications. This presentation discusses commercial DAC project delivery across the UK, Europe, North America, and Australia, including the impact of government policy and incentives and the requirements for secure, low-carbon industrial supply chains.`,
      'kevin-norfleet': `Carbon capture and utilization offers a complementary pathway to geological storage by converting captured CO2 into chemicals and materials that can displace conventional fossil-carbon feedstocks. This presentation shares practical lessons from Celanese’s commercial-scale operation of a 180,000-ton-per-year CO2-to-methanol project, including carbon accounting, customer adoption, green premiums, project economics, and implementation at scale.`,
      'wim-vermaas': `The panel explores ways to turn DAC-generated CO2 into a resource, with an emphasis on economic feasibility and sustainability. Panelists discuss the best uses for captured CO2, whether DAC makes sense for particular applications, key process improvements, scaling challenges, and near-term developments needed to advance CO2 utilization.`,
      'jennifer-wade-session6': `As carbon dioxide removal moves from research to deployment, many potential sites are near tribal lands in the Southwest and Intermountain West. This panel brings together established and emerging tribal energy leaders to discuss whether engineered carbon removal fits tribal values and how Indigenous values can shape its future. Discussion addresses land and water relationships, drought and extraction, carbon governance, project benefits, siting, consent, and tribal sovereignty.`,
      'ryan-lively': `TBD`
    };

    presentationDialog.querySelector('.speaker-dialog-close')?.addEventListener('click', () => presentationDialog.close());
    presentationDialog.addEventListener('click', event => {
      if (event.target === presentationDialog) {
        presentationDialog.close();
      }
    });

    document.querySelectorAll('[data-presentation-dialog]').forEach(button => {
      button.addEventListener('click', () => {
        document.getElementById('presentation-dialog-name').textContent = button.dataset.name || '';
        document.getElementById('presentation-dialog-meta').textContent =
          [button.dataset.type, button.dataset.affiliation].filter(Boolean).join(' · ');
        setChemicalSubscripts(
          document.getElementById('presentation-dialog-title'),
          button.dataset.title || ''
        );
        setChemicalSubscripts(
          document.getElementById('presentation-dialog-content'),
          presentationAbstracts[button.dataset.presentationDialog] || 'Abstract not yet provided.'
        );
        presentationDialog.showModal();
      });
    });
  }

  // Smooth scrolling for anchor links with header offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
});

