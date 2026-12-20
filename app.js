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
      'elwin-hunter-sellars': `Direct air capture is likely to be a major player in pathways towards achieving net-zero emissions, but its deployment is limited by its high energy intensity, particularly the regeneration of the capture media. Current methods of solid sorbent regeneration rely on indirect methods, which are slow with reduced thermal efficiency, or direct steaming, which has high water losses and can lead to leaching and degradation of the sorbent. Direct Joule-heating of the sorbent has become attractive due to its high efficiency and rapid heating, but it often requires a composite system of sorbent and heating element, increasing complexity and cost.

Our findings show that both the capture and heating elements can be combined into a single material, namely high surface area carbon aerogels. These aerogels, derived from resorcinol-formaldehyde (RF), can be functionalized with amines or metal carbonates to achieve high selectivity for CO2 in dilute conditions, with capacities as high as 3.5 mmol/g. The tunable resistivity of the carbon enables Joule-heating to regeneration temperatures above 120°C in less than 10 seconds.

One advantage of these RF aerogels is their ability to be 3D printed. We used negative additive manufacturing to produce aerogels in structures including woodpile and square-channel monolith geometries. These geometries aid in providing electrical contact during Joule-heating and improve integration into fixed-bed flow systems, simplifying the manufacturing of contactor modules.`,
      'haibo-liu': `The widespread deployment of direct air capture (DAC) remains constrained by energy-intensive air handling, thermal energy requirements for sorbent regeneration, and geographically restricted access to geological CO2 storage. Here, we present a gravity-driven micro-slurry DAC process that addresses these challenges by integrating passive air contacting with ambient-temperature seawater regeneration. Micronized hybrid ion-exchange particles (DeCarbon-HIX) are suspended in water and recirculated across an inclined surface, enabling atmospheric CO2 capture without fans or blowers.

Under ambient conditions (approximately 420 ppm CO2, 22°C), reducing the mean particle size from 300 to 100 μm increased the 5-hour CO2 uptake from 0.06 to 0.78 mol kg−1. Natural seawater serves as a regenerant, transferring captured CO2 into an aqueous bicarbonate stream, while subsequent lime conditioning restores the sorbent for reuse. Over 50 consecutive capture–regeneration cycles, working capacity remained within 0.73–0.84 mol kg−1, with average CO2 recovery exceeding 95% and negligible particle attrition.

For a conceptual module designed to capture one tonne of CO2 annually, the estimated direct operating electricity demand is 682 kWh tCO2−1, without thermal desorption or gaseous CO2 compression. By integrating atmospheric CO2 capture with aqueous bicarbonate recovery, this approach offers a pathway toward distributed coastal DAC deployment powered by renewable electricity, reducing dependence on dedicated thermal energy supplies, CO2 transport networks, and geological storage infrastructure.`,
      'mustapha-soukri': `This project will develop and demonstrate an integrated, wind-driven, bench-scale direct air capture (DAC) system designed to reduce the cost and energy requirements of removing carbon dioxide (CO2) from ambient air. The approach combines RTI’s advanced amine-functionalized solid sorbents with hybrid additive manufacturing (HAM) to produce compact, high-performance contactor modules optimized for passive airflow. By harnessing ambient wind instead of energy-intensive fans, the system aims to minimize electrical demand while maintaining efficient mass transfer and low pressure drop.

The system will be designed for continuous capture through alternating adsorption and low-temperature desorption cycles (80–120°C), using waste heat for sorbent regeneration to further reduce energy consumption. Bench-scale validation at a target capture rate of at least 2 kg CO2 per day will evaluate performance under real atmospheric conditions, including the effects of humidity and airborne contaminants. Integrated materials and process optimization, modular design, and advanced modeling will address key barriers to DAC deployment, including capital cost, energy intensity, and scalability.

Successful demonstration will advance the technology toward technology readiness level 5 (TRL 5) and establish a technical foundation for scale-up and commercialization. By integrating passive airflow, advanced sorbents, and waste-heat regeneration, the project aims to enable scalable, cost-effective atmospheric carbon removal in support of climate mitigation and global decarbonization goals.`,
      'miles-salas': `Reactive Carbon Capture (RCC) is an emergent field in CCUS that aims to combine capture of CO2 from point-source or direct air capture emissions and directly convert it into value-added commodity products without intermediate separation, purification, and transport steps. There are currently three main pathways: thermochemical, electrochemical, and biological. This technology is generally at low technology-readiness levels (1–3), but efforts to scale and test conditions for development and deployment are accelerating. In recent years, deep eutectic solvents (DES) have become a growing focus in CCU and RCC applications because of their unique and tunable properties.

Tunability of DES mixtures allows components to be selected for a specific application and controlled for properties such as CO2 capacity, viscosity, thermal stability, hazards or toxicity, and cost. These solvents contain cross-functional groups that promote CO2 absorption at mild conditions and can be used in electrochemical pathways to convert captured CO2 into value-added products.

This presentation discusses laboratory evaluation of DES absorption, desorption, and electrochemical performance in batch and flow conditions with idealized and simulated flue-gas conditions. It also addresses challenges, opportunities for improvement, and next steps, including a proprietary flow-through electrochemical cell design, experimental testing, process optimization, and the development of commercially viable applications.`,
      'mani-modayil-korah': `Moving direct air capture (DAC) from research to deployment requires sorbents that perform reliably under realistic conditions and repeated capture and regeneration cycles. This panel addresses three questions:

Which design parameters, including chemistry, porosity, surface area, stability, and material form, most strongly influence practical performance?

How should regeneration temperature, pressure, moisture, sweep gas, and duration be selected and reported to evaluate working capacity, energy requirements, and degradation?

What testing protocols should be standardized to enable meaningful comparisons across laboratories and technologies? The panel will explore benchmark conditions, reference materials, normalization methods, and reporting requirements that improve reproducibility and comparison across laboratories.

Researchers and technology developers will leave with priorities for designing representative experiments, reporting capture and regeneration performance transparently, and identifying gaps between laboratory results and deployment requirements.

Proposed duration: 30 minutes
- 2 minutes: Moderator introduction and framing
- 8 minutes: Opening perspectives
- 15 minutes: Moderated discussion
- 5 minutes: Audience questions

Dr. Mani Modayil Korah, Arizona State University; NuAria LLC.`,
      'saloni-shah': `While market-based funding kickstarted Carbon Dioxide Removal (CDR), it cannot sustain gigaton scale. Concentrated corporate buyer demand, high perceived risk, lack of permitting and policy clarity, and missing physical, economic, social, and liability infrastructure create an acute funding and development gap between early-stage and larger-scale investment. Because CDR pathways vary sharply in durability, supply chains, energy requirements, deployment models, and enabling conditions, no single financing mechanism fits all. This presentation proposes a sequenced public-private funding architecture that matches financial instruments to technological and institutional readiness, including public ownership of shared infrastructure, pooled procurement funds, green bonds, financial intermediaries, and a transition corporation with state matching.`,
      'matt-timmins': `Scaling novel Carbon Dioxide Removal (CDR) from approximately 2 MtCO2 per year to gigatonnes rests on policy and finance decisions worth billions. The tools guiding these decisions, including integrated assessment models and Wright's-Law cost curves, chase single "optimal" numbers. They assume steep cost declines where observed learning rates are near zero for biochar and other pathways, and omit buyer certainty, lender risk appetite, verification stringency, and social licence.

ClimateNiche CIC has built an alternative: an open-source agent-based model that simulates the CDR market as adaptive, interacting actors, including developers, buyers, lenders, communities, standards bodies, and government. Findings include that certainty of sale beats carbon price, policy sequencing matters, and policy design determines value for money. The session demonstrates the model live and invites policymakers, developers, buyers, financiers, communities, and verifiers to co-produce future versions.`,
      'mike-robinson': `Despite over a decade of lobbying Congress, the United States still lacks a statutory Net Zero target or a price on carbon, let alone a compliance market for CDR. History shows that major policy changes often begin at the state and provincial level before adoption nationally. This presentation outlines a pathway to building a North American emissions trading and compliance market one state and province at a time.`,
      'erika-la-plante': `Marine carbon dioxide removal (mCDR) could contribute to gigaton-scale carbon management, but deployment requires verifiable quantification of removal and evidence that discharge does not harm marine ecosystems. This presentation describes the MRV and environmental-safety framework for the Equatic process, developed through two 100 kg/day pilots and informing Equatic-1, a 3,650 t/yr plant in Singapore.

Following an ISO 14064-2-compliant methodology aligned with Isometric and Puro protocols, removal is quantified within a closed system before discharge. Sensors measure inorganic carbon in influent, retained solids, and effluent, and net removal is calculated as atmospheric CO2 drawdown minus embodied emissions.

In standardized chronic toxicity tests, purple sea urchin embryos were the most sensitive, with a no-observed-effect concentration of 12.5% effluent. Topsmelt larvae and giant kelp spores were less sensitive, and trace metals remained below reported effect thresholds. Coupling direct measurement with hypothesis-driven ecotoxicology can accelerate permitting and establish confidence in ocean-based CDR.`,
      'sichi-li': `The long-term viability of aminopolymer-based sorbents for direct air capture (DAC) depends on resistance to degradation under repeated adsorption–desorption cycles. This presentation discusses efforts to understand and predict oxidative degradation by integrating experimental characterization, molecular simulations, and kinetic modeling.

First, experiments and first-principles or machine-learning-accelerated molecular dynamics reveal competing effects of CO2 on oxidation chemistry and polymer mobility that explain its nonmonotonic influence on degradation kinetics. Suppressed radical propagation, rather than reduced oxygen diffusivity, is identified as the dominant mechanism underlying CO2-induced stabilization.

Finally, a kinetic modeling framework combines accelerated calorimetric aging experiments with time–temperature superposition to extrapolate degradation behavior toward process-relevant operating conditions. Applied to representative temperature-vacuum swing adsorption cycles, the approach identifies operational steps contributing to oxidative damage and connects molecular mechanisms with macroscopic kinetics and long-term stability.`,
      'jennifer-wade-session4': `Moisture-swing sorbents release CO2 when hydrated, offering a direct air capture pathway that avoids high-temperature regeneration. Vacuum moisture swing (VMS) applies this concept by stripping CO2 from an anion-exchange resin with low-pressure water vapor at near-ambient temperature. Using a dynamic cyclic process model parameterized with measured CO2/H2O isotherms and kinetics, the presentation shows that VMS can achieve sorbent productivities that match or exceed leading thermally regenerated sorbent processes.

The cyclic model is coupled to a balance-of-plant model covering air handling, vacuum, multistage wet-vapor compression, and water recovery for a commercial-scale plant in the U.S. Southwest. The operating cost is dominated by electricity, especially wet-vapor compression. The presentation identifies development priorities including reducing vapor throughput, recovering compression heat, improving kinetics, pairing with low-carbon power, and experimentally validating the full cycle.`,
      'keju-an': `Solid-sorbent direct air capture (DAC) systems experience substantial variations in CO2 productivity and energy demand as ambient temperature, humidity, and electricity conditions change. This presentation presents a physics-informed dynamic reduced-order model for temperature-vacuum swing adsorption that captures CO2-H2O co-adsorption, adsorption–desorption kinetics, incomplete regeneration, and cycle-to-cycle sorbent-state memory.

Approximately 120,000 cycle-resolved simulations were used to train a neural-network surrogate integrated into a model predictive control framework accounting for temperature, humidity, electricity price, and carbon intensity. Year-long simulations for Atoka, Texas, and Madison, Wyoming, demonstrate the potential of adaptive operation to reduce electricity demand and increase CO2 productivity. The physics-to-surrogate workflow supports process-design screening and operating-strategy development for scalable atmospheric CO2 supply systems.`,
      'albert-pujol': `Data center developers are increasingly turning to natural gas off-grid power to minimize development timelines and reduce costs. Without Carbon Capture and Storage (CCS), this trend could substantially increase fossil-based emissions. Direct Air Capture (DAC) offers a pathway for engineered carbon dioxide removal, yet faces substantial scale and financial obstacles. This work presents an integrated model that couples liquid absorption DAC systems (L-DAC) with data-center cooling infrastructure to explore cost reductions through shared infrastructure and process intensification.

A combined MATLAB-Aspen Plus framework assesses the techno-economic feasibility of the integrated system. Results show that capture efficiency, water loss, cooling capacity, and process economics are strongly sensitive to ambient temperature and relative humidity. Strategic plant siting remains critical to balancing operational efficiency against cooling demand in these hybrid systems.`,
      'robin-pham': `Carbon capture projects require a viable route from the CO2 source to storage. Advanced Cooling Technologies, Inc. (ACT) examines how local power prices, recoverable heat, and infrastructure affect energy use, emissions, and costs from direct air or point-source capture through conditioning, transport, and storage. The life cycle assessment combines public datasets with bench-scale results and lessons from an ACT sub-pilot with Lehigh University, designed for 5 tonnes of CO2 per year.

NASA OCO-3 observations provide atmospheric CO2 context, EPA eGRID factors characterize electricity emissions, and U.S. Geological Survey mineral data inform lime feedstock screening. ACT’s capture-stage cost estimates complement National Energy Technology Laboratory benchmarks for industrial capture, pipeline transport, and geologic storage. For direct air capture, the analysis maps energy use and the ratio of captured CO2 to life-cycle CO2 emitted by county across the contiguous United States.

Preliminary modeling suggests that pumping through long seawater intake and bicarbonate return lines can offset electricity savings from avoiding CO2 compression, favoring sites with nearby intakes and outfalls. This work discusses a collaborative coastal pilot to evaluate carbon retention and measure changes in seawater alkalinity and pH.`,
      'florian-chimani': `Total energy demand of around 2,000 kWh per tonne of CO2 is widely regarded as the benchmark for mature direct air capture. This presentation reports more than 4,000 hours of field operation at ambient temperatures ranging from −10°C to 38°C. Roughly 75% of the energy demand is thermal and 25% electrical.

Kelvin’s design grew out of laboratory work covering CO2/H2O co-adsorption, adsorption and desorption kinetics, and sorbent qualification. Insights were validated on a 50 t/yr research unit and carried into commercial products, including the 100 t/yr Kelvin POD and 350 t/yr Kelvin Tower. The presentation compares laboratory predictions with field operation and discusses water management, real-world sorbent degradation, process emissions, reliable laboratory methods, and de-risking DAC scale-up.`,
      'justin-flory-session': `Direct air capture technologies remain constrained by high energy demand and cost. This presentation highlights the development and validation of a moisture-driven DAC platform that passively captures CO2 using anion-exchange sorbents in mesh packets and recovers concentrated CO2 within alkaline solutions. The captured carbon dioxide can be used directly in cyanobacteria or microalgae cultivation or thermally extracted and compressed for use or sequestration.

Wind-tunnel and bench-scale results showed improved drying and loading times and increased biomass productivity. A small pilot system was evaluated outdoors for more than 300 days. The presentation discusses sorbent fouling, UV and water degradation, long-term durability, techno-economic analysis, and life-cycle assessment.`,
      'jasper-wong': `Airhive is a direct air capture company founded in 2022 that is delivering fluidized lime-sorbent technology in commercial projects across carbon utilization, clean industry, and carbon-credit markets in the UK, Europe, North America, and Australia.

This presentation discusses development and delivery of Airhive’s DAC technology, the impact of government policy and incentives, and what is needed for DAC to scale to meet climate goals and provide secure supply of low-carbon products for clean industrial resilience.`,
      'kevin-norfleet': `Carbon capture and utilization offers a complementary pathway to geological storage by converting captured CO2 into chemicals and materials that displace conventional fossil-carbon feedstocks. This presentation shares practical lessons from Celanese’s operation of a 180,000-ton-per-year CO2-to-methanol project.

The discussion includes carbon accounting, communicating value to customers, willingness to pay green premiums, and project economics. It also examines where utilization can complement durable carbon removal and what is required to move CCU from promising technology to scalable carbon management.`,
      'wim-vermaas': `The panel explores ways to turn DAC-generated CO2 into a resource, with an emphasis on economic feasibility and sustainability. Panelists discuss where CO2 utilization makes sense, which DAC process types are suitable, key process improvements, scaling challenges, and next developments needed to advance real-world utilization.

The discussion treats CO2 as a resource rather than a nuisance and synthesizes current uses of DAC-generated CO2, persistent challenges, and approaches to commercialization and scale-up.`,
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

