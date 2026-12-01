export const services = [
  { slug: 'web-development', title: 'Web Development', description: 'Responsive websites and web applications designed around your business workflows.', sections: [
    ['Websites built around your visitors', 'Plan the pages, navigation and forms around what visitors need to understand and do. A clear content structure helps customers find services, compare products and contact your team.'],
    ['From interface to integration', 'Bring responsive interfaces together with backend APIs, content and business systems. Discuss existing tools, accessibility needs and expected traffic before defining the scope.'],
    ['Plan your project', 'Share your existing website, target audience, essential pages and required integrations. We can discuss a suitable approach and the next steps.'],
    ["How a web project runs", "We start by understanding your requirements, then plan the features, design the user experience, develop the site and test it. Deployment support follows, so the move to a live site is planned rather than improvised."],
    ["After launch", "Maintenance, feature upgrades, bug fixes, performance improvements and hosting support can continue after delivery. Note which pages and forms your team expects to update, so this is considered from the start."] ] },
  { slug: 'mobile-app-development', title: 'Mobile App Development', description: 'Cross-platform mobile applications for customer experiences and business operations.', sections: [
    ['Design for everyday tasks', 'Start with the actions people need to complete on a phone, such as checking information, submitting requests or updating work. Keep the essential journey clear on smaller screens.'],
    ['Connect your application', 'Define how the app connects to accounts, APIs and existing business data. Authentication, permissions and unreliable network conditions should be considered during planning.'],
    ['Discuss your requirements', 'Tell us your target platforms, user roles, core workflows and integration needs so the project scope reflects your business.'],
    ["Roles and permissions", "Different people often need different screens. Staff, managers, customers, students or players can each be given role-based access, so everyone sees the tasks and records that apply to them."],
    ["Testing and support", "Check each important journey on the devices your users carry before release. Maintenance, bug fixes and new features can be planned after the first version is in use."] ] },
  { slug: 'cloud-solutions', title: 'Cloud Solutions', description: 'Cloud infrastructure planning and implementation for growing business applications.', sections: [
    ['Infrastructure that fits the workload', 'Choose an approach around application requirements, traffic, data storage and operational responsibilities. Capacity and cost expectations belong in the initial discussion.'],
    ['Prepare for operations', 'Plan environments, deployment processes, monitoring and backup requirements alongside application development. Identify who will respond when a service needs attention.'],
    ['Start with your current setup', 'Share the services you run, expected usage and operational challenges. We can discuss migration or infrastructure improvements against those requirements.'],
    ["Access from anywhere", "Web-based platforms let authorised users work from the office, home or the field with a secure login. Decide who needs access and from where before choosing how to deploy."],
    ["Moving existing data", "If records live in spreadsheets or an older system, identify what has to move, who will check it and when the switch happens. Rehearse the migration with sample data first."] ] },
  { slug: 'backend-engineering', title: 'Backend Engineering', description: 'APIs and database systems that connect interfaces with reliable business workflows.', sections: [
    ['Model the business workflow', 'Identify the records, relationships and state changes that the application needs. Clear data models help teams agree on how information moves through the system.'],
    ['Connect systems through APIs', 'Define API contracts, authentication and role permissions around each integration. Validation and error handling are part of the interface between services.'],
    ['Discuss your backend', 'Bring your existing API documentation, data sources and integration requirements. We can help scope new backend services or improvements to an existing application.'],
    ["Reporting and integrations", "Dashboards, financial summaries, payment tracking and invoices all depend on dependable data. List the reports and external services you need so the data model supports them."],
    ["Room to grow", "Plan for more users, branches and modules. Role-based access and clear API contracts make later additions easier to review and test."] ] },
  { slug: 'ai-solutions', title: 'AI Solutions and Marketing Agents', description: 'AI-assisted workflows for campaigns, content and lead engagement.', sections: [
    ['Choose a focused workflow', 'Start with a specific task where AI assistance could reduce repetitive work. Campaign preparation, content drafts and lead engagement are examples to evaluate against your current process.'],
    ['Keep people in control', 'Agree on approved data sources, review steps and when a person must take over. Define what a useful output looks like before connecting automation to customer-facing workflows.'],
    ['Explore a suitable scope', 'Describe the task, available data, current tools and desired level of human review. These details help determine whether an AI workflow is appropriate.'],
    ["Where AI can help", "Possible uses include analytics, chat support, recommendations, document processing and workflow assistance. Each one needs suitable data and a clear way to check the results."],
    ["Start small and review", "Try one workflow with a limited group, compare the output with how the work is done today, and decide what to change before widening its use."] ] },
  { slug: 'custom-software-development', title: 'Custom Software Development', description: 'Tailored business applications that connect your teams, data and operational processes.', sections: [
    ['Start with the business problem', 'Map the tasks your team performs, the information it needs and the limitations of existing tools. This creates a practical basis for deciding what to build first.'],
    ['Connect the right components', 'A custom solution can bring together web interfaces, backend APIs, reporting and integrations. The right scope depends on your users and the systems already in place.'],
    ['Define a reviewable first release', 'Prioritize the essential workflows and agree on how they will be reviewed. Share your requirements with YarrowTech to discuss the approach, dependencies and next steps.'],
    ["What can be tailored", "Modules, dashboards, user roles, reports, branding, workflows and integrations can be shaped around how your company operates. You can begin with selected modules and expand later."],
    ["From idea to delivery", "The work moves through requirements, feature planning, user experience design, development, testing and deployment support, with a chance to review before each next step."] ] },
  { slug: 'erp-development', title: 'ERP Development', description: 'Connected ERP workflows for education, retail, food and beverage, and sports operations.', sections: [
    ['Bring operations together', 'ERP planning starts with the people, records and approvals involved in everyday work. Identify where separate spreadsheets or applications cause duplicate effort or inconsistent reporting.'],
    ['Explore an industry platform', 'YarrowTech has product platforms for education, retail, food and beverage, and sports management. Review the relevant product to see how its listed capabilities match your requirements.'],
    ['Plan permissions and rollout', 'Define user roles, migration requirements, reports and integration dependencies before implementation. A demo can help clarify the fit and any additional requirements.'],
    ["Modules you can combine", "An ERP can cover clients, projects, payments, inventory, employees, reporting and role-based dashboards. Choose the modules your organisation needs now and add others when required."],
    ["Multiple branches", "Schools, retail chains, restaurants and academies with several locations can ask for centralised control with branch-level access. Record what head office and each branch must see."] ] },
];

export const industries = [
  { slug: "education", title: "Education Management Software", productSlug: "electronic-educare",
    description: "School management software covering learning, administration, attendance, communication and reports for staff, students and parents.",
    sections: [
      ["The daily problem", "Registers, separate apps and manual reports make it hard to see what is happening across a school. Staff re-enter the same details, and parents wait for updates."],
      ["What to bring into one system", "Student and staff records, academic and learning workflows, attendance, communication and reporting work better when they share one source of information."],
      ["Who needs access", "Administrators, teachers, students and parents have different jobs to do. Role-based access gives each group the information that applies to them."],
      ["Before you choose", "List the records you keep today, the reports you are asked for and the messages you send to families. Bring those to a demo and check each one."],
    ] },
  { slug: "retail", title: "Retail Management Software", productSlug: "retail-management-system",
    description: "Retail management software for stock, billing, vendors, staff and daily sales in shops, supermarkets, distributors and franchise stores.",
    sections: [
      ["The daily problem", "When stock, billing and vendor records sit in different places, counts drift, orders are missed and it takes too long to know how the day went."],
      ["What to bring into one system", "Products and inventory, sales and billing, vendor workflows, employee controls and reports on stock and revenue belong together."],
      ["More than one outlet", "Branch-level controls help a business with several stores decide what each location can change, while keeping a view across all of them."],
      ["Before you choose", "Take a normal day, from receiving goods to closing the till, and walk through it in a demo, including returns and stock corrections."],
    ] },
  { slug: "food-and-beverage", title: "Food and Beverage Management Software", productSlug: "food-and-beverage-management-system",
    description: "Restaurant management software for orders, menus, inventory, kitchen workflows, staff and reports in cafes, cloud kitchens and food chains.",
    sections: [
      ["The daily problem", "Orders, kitchen activity and stock change quickly. Without one view, ingredients run out unnoticed and managers find out about costs too late."],
      ["What to bring into one system", "Order management, menu operations, kitchen workflow, inventory control, staff activity and financial summaries support each other."],
      ["From one counter to many", "Cafes, bakeries, hotels, cloud kitchens and food chains work differently. Choose the modules you need now, with custom modules for growing chains."],
      ["Before you choose", "Follow one order from the customer to the kitchen to the bill, then check how it changes stock and reports. Raise any exception your team handles often."],
    ] },
  { slug: "sports", title: "Sports Management Software", productSlug: "esportm",
    description: "Sports management software for player profiles, performance and health metrics, coaching workflows and club decisions.",
    sections: [
      ["The daily problem", "Player details, match notes and fitness records are easy to scatter across notebooks and spreadsheets, which makes progress hard to judge."],
      ["What to bring into one system", "Player profiles, performance and health metrics, coach and club workflows and analytics for selection belong in one place."],
      ["Who uses it", "Academies, clubs, coaches, players, tournament organisers and sports institutions each look at the data differently, so agree on who can view and edit it."],
      ["Before you choose", "Pick the measures your coaches act on, and ask to see them recorded and reviewed for a sample player. Health information needs particular care about access."],
    ] },
];

export const articles = [
  { slug: 'planning-an-erp-project', title: 'How to prepare your team for an ERP project', description: 'A practical checklist for documenting workflows, user roles, data and integrations before an ERP discussion.', sections: [
    ['Map the work before choosing features', 'List the recurring tasks your team performs and who owns each one. Record where information is first entered, where approvals happen and which reports people use. This helps separate essential workflows from features that can wait.'],
    ['Review data and permissions', 'Identify the spreadsheets and applications that contain the records you need. Check for duplicate entries and missing fields. Write down which roles should be able to view, create or approve each type of record.'],
    ['Prepare a realistic demo scenario', 'Use a representative workflow and sample data without confidential information. Ask the team to follow the process from start to finish, including exceptions. Record gaps and integration questions for the next discussion.'],
    ['Agree on success before rollout', 'Decide what a successful first release must support and who will verify it. Include training, migration and support responsibilities in the plan. Review YarrowTech’s ERP services and industry products to prepare your requirements.'] ], serviceSlug: 'erp-development' },
  { slug: 'choosing-business-software', seoTitle: 'Existing Platform or Custom Software?', title: 'Choosing between an existing platform and custom software', description: 'Questions to help compare an industry platform with a custom business application.', sections: [
    ['Start with the essential workflow', 'Write down what your business needs to do before comparing feature lists. Distinguish requirements from preferences and consider the people who will use the software each day.'],
    ['Compare fit and integration needs', 'An industry platform is worth exploring when its workflows match your operations. Custom software is worth discussing when important processes or integrations need a different approach. Test those assumptions with a concrete demonstration.'],
    ['Consider ongoing responsibilities', 'Ask how data will be imported and exported, how users and permissions are managed, and how changes are requested. Include maintenance, support and training in your evaluation.'],
    ['Make the next conversation specific', 'Share your user roles, current tools, critical workflows and constraints. A focused brief makes it easier to discuss whether an existing YarrowTech product or a custom application is a suitable starting point.'] ], serviceSlug: 'custom-software-development' },
];
