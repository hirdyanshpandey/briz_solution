export const portfolio=[
 ['Aviation & immersive learning','plane',[
 ['virtual-reality','Rehearse A320 family walkarounds, wheel chock installation, oil servicing and LEAP-1A engine starts in VR.'],
 ['simulation','Visualise facility layouts, passenger lounges and equipment before construction. Connect VR lessons to a learning management system.'],
 ['metaverse','Build AR brand experiences, tourism and handloom kiosks, entertainment zones and virtual tours.'],
 ['aviation-software','Connect airline operations, maintenance work orders, training and equipment health data.']]],
 ['Cloud & operations','cloud',[
 ['cloud','Plan AWS, Azure, GCP and VMware Cloud Foundation deployments. Review architecture, rework applications, optimise costs, database performance and CDN billing.'],
 ['managed','Monitor infrastructure, services, databases and apps. Manage patches, backups, capacity, incidents, problems, changes, risks and knowledge. Test failover with disaster recovery drills.'],
 ['devops','Automate releases with CI/CD, infrastructure as code, DevSecOps and automatic recovery. Prototype new services and consolidate underused instances.'],
 ['security','Manage identities, firewalls, endpoint protection, malware detection, central logs and SIEM. Encrypt data at rest and in transit.']]],
 ['Enterprise platforms','blocks',[
 ['oracle','Run Oracle Apps DBA and Exadata environments. Tune performance, audit databases, replicate data, patch and upgrade editions, and migrate from data centres to the cloud. Support ERP, SCM, CRM and BI.'],
 ['sap','Implement SAP ITSM and Focused Build. Manage rollouts, migrations, upgrades, production support and independent testing. Integrate Fiori, MS Project, RFID scanners, MES, HRMS, dealer systems, supplier and customer portals.'],
 ['salesforce','Start with a CRM health check or a quick rollout. Migrate records, connect SAP and IoT, and extend Salesforce with LWC, Aura, Apex and Visualforce. Add specialists or outsource ongoing support.'],
 ['guidewire','Configure Guidewire ClaimCenter for commercial property and casualty insurance. Implement claims workflows, integrations, batch jobs, queues and event messaging.']]],
 ['Data & connected systems','cpu',[
 ['ai','Combine cloud AI, machine learning and data science to forecast demand, spot maintenance patterns and guide decisions.'],
 ['iot','Connect sensors and PLCs to live dashboards. Build embedded firmware and track equipment across the production floor.'],
 ['automation','Move manual approvals into tracked workflows. Automate data ingestion, Snowball transfers, S3 copies and access controls.']]],
 ['Software & design','monitor-smartphone',[
 ['web','Build responsive portals and progressive web apps using PHP, Node.js, Angular and React.'],
 ['mobile','Prototype accessible interfaces and build mobile apps with Swift, Objective-C, Flutter, React Native and Firebase.'],
 ['enterprise','Develop APIs, integrations and analytics with Java, Spring, .NET and Python. Work with MySQL, PostgreSQL, MongoDB, Redis, Cassandra and Elasticsearch.'],
 ['digital','Map processes and validate a pilot before rollout across banking, pharma, automotive, property, consumer goods, power, retail, oil and gas, telecom and steel.']]]]
export function showcase(icon,solutions,link){
 const stories=[
 ['Aircraft engineering','/vr-training-engineer.jpg','Engineering teams practised servicing, safety checks and aircraft inspections in VR.','18.75%','28.94%'],
 ['Passenger experiences','/aviation-banner.jpg','Airport teams previewed lounge layouts and created interactive tourism and retail experiences.','8%','6%'],
 ['Factory operations','/turbine.webp','Teams combined VR lessons and a learning platform with PLC integration and live IoT data.','21%','16%']]
 return `<div class="cap"><div class="capHero"><div class="eyebrow">Briz Solution / Capabilities</div><h1>What can we build together?</h1><p>From a single workflow to a virtual aircraft hangar, explore what our teams can deliver.</p><label>${icon('search')}<input type="search" placeholder="Search capabilities" aria-label="Search capabilities"></label></div>
 <div class="filters"><button aria-pressed="true" data-cat="all">All</button>${portfolio.map(([title,i],n)=>`<button aria-pressed="false" data-cat="${n}">${icon(i)}${title}</button>`).join('')}</div>
 <p hidden role="status">No matches. Try another service or select All.</p>
 ${portfolio.map(([title,i,items],n)=>`<div data-family="${n}"><h2>${title}</h2><div class="capGrid">${items.map(([id,d])=>`<a href="/solutions/${id}">${icon(i)}<h3>${solutions[id][0]}</h3><p>${d}</p>${icon('arrow-up-right')}</a>`).join('')}</div></div>`).join('')}
 <h2>Project results</h2><p>Figures reported in the Briz Solution capability deck for individual projects.</p><div class="capGrid">${stories.map(([t,img,d,a,b])=>`<article><img loading="lazy" alt="" src="${img}"><h3>${t}</h3><p>${d}</p><strong>${a}</strong> <span>shorter timeframe</span><br><strong>${b}</strong> <span>lower operating costs</span></article>`).join('')}</div>
 <h2>How we run projects</h2><div class="capGrid">${['Weekly delivery checkpoints','Account reviews','Executive alignment'].map((t,n)=>`<article><strong>0${n+1}</strong><h3>${t}</h3><p>${['Your team and ours review progress, report issues and agree on next steps.','Every week or two, project leads review scope, resolve blockers and plan additional work.','Every two weeks, senior leaders from both teams check delivery against business objectives.'][n]}</p></article>`).join('')}</div>${link('/contact','Discuss your project','btn')}</div>`
}
