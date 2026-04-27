import PageTransition from '@/components/PageTransition';
import './products.css';

export const metadata = {
  title: 'Products',
};

export default function ProductsPage() {
  return (
    <PageTransition>
      <section className="products-header">
        <div className="container">
          <span className="badge-custom" style={{ background: 'rgba(79,70,229,0.2)' }}>
            Products
          </span>
          <h1 className="products-headerTitle">Welcome to Product Page</h1>
          <p className="products-headerSubtitle">
            Explore our solutions and product offerings designed to help your business grow.
          </p>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">DASHBOARD MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Crafted with precision, our Dashboard Management System caters to the unique
                operational needs of modern businesses. Seamlessly integrating data from various
                sources, it provides an intuitive platform for efficient decision-making. Gain
                unparalleled control over your operations with features like customizable widgets,
                real-time analytics, and interactive visualizations, ensuring you stay ahead in the
                dynamic business landscape.
              </p>

              <ul className="products-featureList">
                <li>Visualize Data</li>
                <li>Customizable Widgets</li>
                <li>Real-Time Analytics</li>
                <li>Interactive Visualizations</li>
                <li>Efficient Decision-Making</li>
                <li>Data Integration</li>
                <li>User-Friendly Interface</li>
                <li>Notification Alerts</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="products-featureMedia products-shade-strong" aria-label="Image placeholder">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/it-hero.png"
                    alt="Dashboard management system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--textile products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--alt products-shade-strong" aria-label="Image placeholder">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/textile-hero.png"
                    alt="Textile management system"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="products-featureTitle">TEXTILE MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Tailored for the textile industry, our Textile Management System is intricately designed to
                meet the specific demands of your business. From raw material procurement to production
                scheduling and order fulfillment, this system streamlines your processes with precision.
                Enjoy features like inventory tracking, quality control, and production efficiency
                analytics, ensuring your textile operations run seamlessly.
              </p>

              <ul className="products-featureList">
                <li>Raw Material Procurement</li>
                <li>Production Scheduling</li>
                <li>Order Fulfillment</li>
                <li>Inventory Tracking</li>
                <li>Quality Control</li>
                <li>Efficiency Analytics</li>
                <li>User-Friendly Interface</li>
                <li>Real-Time Reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">WEAVING MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Precision meets efficiency in our Weaving Management System, designed exclusively for the
                weaving industry. Seamlessly managing the weaving process from design to production, it
                ensures optimal resource utilization and enhanced productivity. With features like pattern
                design, loom scheduling, and quality monitoring, our system empowers you to weave success
                at every step.
              </p>

              <ul className="products-featureList">
                <li>Pattern Design</li>
                <li>Loom Scheduling</li>
                <li>Quality Monitoring</li>
                <li>Production Efficiency</li>
                <li>Resource Utilization</li>
                <li>User-Friendly Interface</li>
                <li>Real-Time Reporting</li>
                <li>Customizable Workflows</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--stack products-shade-strong" aria-label="Image placeholder">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/weaving-hero.png"
                    alt="Weaving management system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--window products-shade-strong" aria-label="Hospital image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/hospital-hero-2.png"
                    alt="Hospital management system"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="products-featureTitle">HOSPITAL MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Dedicated to healthcare excellence, our Hospital Management System is a comprehensive
                solution designed to streamline hospital operations. From patient registration to
                appointment scheduling and billing, this system ensures seamless and efficient
                management. Experience enhanced patient care with features such as electronic health
                records, staff management, and inventory control, making healthcare administration a
                smooth and reliable process.
              </p>

              <ul className="products-featureList">
                <li>Patient Registration</li>
                <li>Appointment Scheduling</li>
                <li>Billing Management</li>
                <li>Electronic Health Records</li>
                <li>Staff Management</li>
                <li>Inventory Control</li>
                <li>User-Friendly Interface</li>
                <li>Real-Time Reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">SCHOOL MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Tailored for educational institutions, our School Management System is a holistic solution
                designed to enhance administrative efficiency. From student enrollment to grade tracking
                and communication management, this system empowers schools to thrive in the digital era.
                Enjoy features like attendance tracking, timetable creation, and parent-teacher
                communication, ensuring a seamless and organized academic environment.
              </p>

              <ul className="products-featureList">
                <li>Student Enrollment</li>
                <li>Grade Tracking</li>
                <li>Communication Management</li>
                <li>Attendance Tracking</li>
                <li>Timetable Creation</li>
                <li>Parent-Teacher Communication</li>
                <li>User-Friendly Interface</li>
                <li>Real-Time Reporting</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--ribbon products-shade-strong" aria-label="School image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/school-hero-2.png"
                    alt="School management system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--inventory products-shade-strong" aria-label="Inventory image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/inventory-hero-2.png"
                    alt="Inventory management system"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="products-featureTitle">INVENTORY MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Optimize your business operations with our Inventory Management System, a robust solution
                designed for seamless control over your stock. From product tracking to order fulfillment
                and restocking, this system ensures efficient inventory management. Explore features like
                real-time tracking, automated reorder alerts, and customizable reporting, empowering your
                business with accuracy and foresight.
              </p>

              <ul className="products-featureList">
                <li>Product Tracking</li>
                <li>Order Fulfillment</li>
                <li>Restocking Management</li>
                <li>Real-Time Tracking</li>
                <li>Automated Reorder Alerts</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Inventory Control</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">TRANSPORTATION MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Navigate the logistics landscape with our Transportation Management System, a
                comprehensive solution tailored for efficient and optimized transportation operations.
                From route planning to fleet tracking and shipment management, this system ensures
                seamless coordination. Benefit from features like real-time tracking, route optimization,
                and logistics analytics, empowering your transportation business with precision and
                reliability.
              </p>

              <ul className="products-featureList">
                <li>Route Planning</li>
                <li>Fleet Tracking</li>
                <li>Shipment Management</li>
                <li>Real-Time Tracking</li>
                <li>Route Optimization</li>
                <li>Logistics Analytics</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Transportation Coordination</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--oval products-shade-strong" aria-label="Transportation image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/transport-hero-2.png"
                    alt="Transportation management system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--pentagon products-shade-strong" aria-label="Trading image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/trading-hero-2.png"
                    alt="Trading management system"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="products-featureTitle">TRADING MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Elevate your trading business with our Trading Management System, meticulously designed to
                enhance operational efficiency. From order processing to inventory tracking and sales
                management, this system ensures precision in every transaction. Enjoy features like
                real-time market updates, trade analytics, and customer relationship management, empowering
                your trading business to thrive in dynamic market conditions.
              </p>

              <ul className="products-featureList">
                <li>Order Processing</li>
                <li>Inventory Tracking</li>
                <li>Sales Management</li>
                <li>Real-Time Market Updates</li>
                <li>Trade Analytics</li>
                <li>Customer Relationship Management</li>
                <li>User-Friendly Interface</li>
                <li>Dynamic Market Adaptability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">ACCOUNTS MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Streamline your financial processes with our Accounts Management System, a comprehensive
                solution designed for precise control over your financial transactions. From ledger
                maintenance to financial reporting and budgeting, this system ensures accurate and
                efficient accounts management. Explore features like real-time financial insights,
                automated invoicing, and customizable reporting, empowering your business with fiscal
                accuracy and foresight.
              </p>

              <ul className="products-featureList">
                <li>Ledger Maintenance</li>
                <li>Financial Reporting</li>
                <li>Budgeting Management</li>
                <li>Real-Time Financial Insights</li>
                <li>Automated Invoicing</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Accounts Control</li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--parallelogram products-shade-strong" aria-label="Accounts image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/accounts-hero-2.png"
                    alt="Accounts management system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--cf products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--heptagon products-shade-strong" aria-label="Clearing and forwarding image">
                <div className="products-featureMediaInner">
                  <img
                    className="products-featureImg"
                    src="/images/products/clearing-hero-2.png"
                    alt="Clearing and forwarding system"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <h2 className="products-featureTitle">CLEARING AND FORWARDING SYSTEM</h2>
              <p className="products-featureText">
                Simplify and enhance your logistics operations with our Clearing and Forwarding System,
                tailored to meet the dynamic demands of the industry. From document processing to customs
                clearance and shipment tracking, this system ensures a streamlined supply chain. Explore
                features like real-time tracking, automated documentation, and compliance management,
                empowering your business with efficiency and accuracy.
              </p>

              <ul className="products-featureList">
                <li>Document Processing</li>
                <li>Customs Clearance</li>
                <li>Shipment Tracking</li>
                <li>Real-Time Tracking</li>
                <li>Automated Documentation</li>
                <li>Compliance Management</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Supply Chain Coordination</li>
                <li>Order Processing</li>
                <li>Inventory Tracking</li>
                <li>Sales Management</li>
                <li>Real-Time Market Updates</li>
                <li>Trade Analytics</li>
                <li>Customer Relationship Management</li>
                <li>User-Friendly Interface</li>
                <li>Dynamic Market Adaptability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* === Screenshot-style sections === */}

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">MEDICINE DISTRIBUTION SYSTEM</h2>
              <p className="products-featureText">
                Optimize your pharmaceutical operations with our Medicine Distribution System, a
                comprehensive solution designed for efficient and precise management of medical inventory.
                From order processing to delivery tracking and regulatory compliance, this system ensures
                seamless pharmaceutical distribution. Explore features like real-time inventory monitoring,
                order fulfillment analytics, and compliance reporting, empowering your business with
                reliability and compliance adherence.
              </p>
              <ul className="products-featureList">
                <li>Order Processing</li>
                <li>Delivery Tracking</li>
                <li>Regulatory Compliance</li>
                <li>Real-Time Inventory Monitoring</li>
                <li>Order Fulfillment Analytics</li>
                <li>Compliance Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Pharmaceutical Distribution</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--blobA products-shade-only" aria-label="Medicine image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/MEDICINE_DISTRIBUTION_SYSTEM.png" alt="Medicine distribution system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <h2 className="products-featureTitle">CONFECTIONERY SALE PURCHASE SYSTEM</h2>
              <p className="products-featureText">
                Sweeten your confectionery business with our Sale Purchase System, intricately designed to
                meet the unique demands of the industry. From inventory tracking to sales management and
                order fulfillment, this system ensures precision in every transaction. Enjoy features like
                real-time stock updates, automated reorder alerts, and customer relationship management,
                empowering your confectionery business to thrive in a competitive market.
              </p>
              <ul className="products-featureList">
                <li>Inventory Tracking</li>
                <li>Sales Management</li>
                <li>Order Fulfillment</li>
                <li>Real-Time Stock Updates</li>
                <li>Automated Reorder Alerts</li>
                <li>Customer Relationship Management</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Confectionery Business Control</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="products-featureMedia products-featureMedia--blobB products-shade-only" aria-label="Confectionery image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/CONFECTIONERY_SALE_PURCHASE_SYSTEM.png" alt="Confectionery sale purchase system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="products-featureTitle">HR AND PAYROLL SYSTEM</h2>
              <p className="products-featureText">
                Optimize your workforce management with our HR and Payroll System, a comprehensive solution
                designed for precise control over human resources and payroll processes. From employee
                onboarding to attendance tracking and salary management, this system ensures streamlined HR
                operations. Explore features like real-time payroll processing, leave management, and
                compliance reporting, empowering your business with efficient HR and payroll administration.
              </p>
              <ul className="products-featureList">
                <li>Employee Onboarding</li>
                <li>Attendance Tracking</li>
                <li>Salary Management</li>
                <li>Real-Time Payroll Processing</li>
                <li>Leave Management</li>
                <li>Compliance Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient HR and Payroll Administration</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="products-featureMedia products-featureMedia--parallelogram products-shade-only" aria-label="HR and payroll image placeholder">
                <div className="products-featureMediaInner products-placeholder-clean">
                  <img
                    className="products-featureImg"
                    src="/images/products/HR_AND_PAYROLL_SYSTEM.png"
                    alt="HR and payroll system"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <h2 className="products-featureTitle">TIME AND ATTENDANCE SYSTEM</h2>
              <p className="products-featureText">
                Enhance workforce productivity with our Time and Attendance System, a robust solution tailored
                for efficient time tracking and management. From employee clock-in to leave requests and
                overtime monitoring, this system ensures precise control over workforce attendance. Explore
                features like real-time attendance tracking, automated timesheet generation, and customizable
                reporting, empowering your business with streamlined time management.
              </p>
              <ul className="products-featureList">
                <li>Employee Clock-In</li>
                <li>Leave Requests</li>
                <li>Overtime Monitoring</li>
                <li>Real-Time Attendance Tracking</li>
                <li>Automated Timesheet Generation</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Time Management</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="products-featureMedia products-featureMedia--blobD products-shade-strong" aria-label="Time and attendance image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/TIME_AND_ATTENDANCE_SYSTEM.png" alt="Time and attendance system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-1">
              <h2 className="products-featureTitle">POINT OF SALE SYSTEM</h2>
              <p className="products-featureText">
                Transform your retail operations with our Point of Sale (POS) System, a user-friendly and
                efficient solution designed to streamline transactions. From product scanning to payment
                processing and inventory management, this system ensures a seamless retail experience. Explore
                features like real-time sales tracking, customer relationship management, and integrated payment
                options, empowering your business with enhanced efficiency and customer satisfaction.
              </p>
              <ul className="products-featureList">
                <li>Product Scanning</li>
                <li>Payment Processing</li>
                <li>Inventory Management</li>
                <li>Real-Time Sales Tracking</li>
                <li>Customer Relationship Management</li>
                <li>Integrated Payment Options</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Retail Operations</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-2">
              <div className="products-featureMedia products-featureMedia--rhombus products-shade-strong" aria-label="POS image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/POINT_OF_SALE_SYSTEM.png" alt="Point of sale system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-2 order-lg-2">
              <h2 className="products-featureTitle">PRODUCTION MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Optimize your manufacturing processes with our Production Management System, a comprehensive
                solution designed for efficient control over your production operations. From order processing
                to resource allocation and quality control, this system ensures streamlined production
                management. Explore features like real-time production tracking, automated workflow management,
                and customizable reporting, empowering your business with precision and operational efficiency.
              </p>
              <ul className="products-featureList">
                <li>Order Processing</li>
                <li>Resource Allocation</li>
                <li>Quality Control</li>
                <li>Real-Time Production Tracking</li>
                <li>Automated Workflow Management</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Production Management</li>
              </ul>
            </div>
            <div className="col-lg-6 order-1 order-lg-1">
              <div className="products-featureMedia products-featureMedia--circle products-shade-strong" aria-label="Production image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/PRODUCTION_MANAGEMENT_SYSTEM.png" alt="Production management system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-1">
              <h2 className="products-featureTitle">DIGITAL GATE PASS MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Enhance your security measures with our Digital Gate Pass Management System, a sophisticated
                solution designed for efficient control over access and visitor management. From digital pass
                issuance to entry tracking and real-time reporting, this system ensures a secure and streamlined
                facility. Explore features like biometric authentication, visitor registration, and customizable
                access permissions, empowering your business with advanced security protocols and visitor management.
              </p>
              <ul className="products-featureList">
                <li>Digital Pass Issuance</li>
                <li>Entry Tracking</li>
                <li>Real-Time Reporting</li>
                <li>Biometric Authentication</li>
                <li>Visitor Registration</li>
                <li>Customizable Access Permissions</li>
                <li>User-Friendly Interface</li>
                <li>Advanced Security Protocols</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-2">
              <div className="products-featureMedia products-featureMedia--stack" aria-label="Digital gate pass image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/DIGITAL_GATE_PASS_MANAGEMENT_SYSTEM.png" alt="Digital gate pass management system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <h2 className="products-featureTitle">LIBRARY MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Organize and simplify your library operations with our Library Management System, a comprehensive
                solution designed for efficient control over library resources. From book cataloging to member
                management and circulation tracking, this system ensures a streamlined library experience. Explore
                features like real-time inventory monitoring, automated overdue reminders, and customizable reporting,
                empowering your library with precision and enhanced user experience.
              </p>
              <ul className="products-featureList">
                <li>Automated Overdue Reminders</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Library Operations</li>
                <li>Real-Time Inventory Monitoring</li>
                <li>Book Cataloging</li>
                <li>Member Management</li>
                <li>Circulation Tracking</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="products-featureMedia products-featureMedia--pentagon products-shade-strong" aria-label="Library image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/LIBRARY_MANAGEMENT_SYSTEM.png" alt="Library management system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-1">
              <h2 className="products-featureTitle">RETAIL MANAGEMENT SYSTEM</h2>
              <p className="products-featureText">
                Elevate your retail business with our Retail Management System, a comprehensive solution designed
                for efficient and integrated retail operations. From inventory tracking to sales management and
                customer relationship management, this system ensures precision in every aspect of your retail
                venture. Enjoy features like real-time sales analytics, order fulfillment tracking, and customizable
                reporting, empowering your business with streamlined and customer-centric retail management.
              </p>
              <ul className="products-featureList">
                <li>Inventory Tracking</li>
                <li>Sales Management</li>
                <li>Customer Relationship Management</li>
                <li>Real-Time Sales Analytics</li>
                <li>Order Fulfillment Tracking</li>
                <li>Customizable Reporting</li>
                <li>User-Friendly Interface</li>
                <li>Efficient Retail Operations</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-2">
              <div className="products-featureMedia products-featureMedia--irregularHex products-shade-strong" aria-label="Retail image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/RETAIL_MANAGEMENT_SYSTEM.png" alt="Retail management system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding products-feature products-feature--bgblue">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <h2 className="products-featureTitle">JEWELRY SALE PURCHASESYSTEM</h2>
              <p className="products-featureText">
                Elevate your jewelry business with our Sale Purchase System, meticulously crafted to meet the unique
                demands of the jewelry industry. From inventory tracking to sales management and order fulfillment,
                this system ensures precision in every transaction. Benefit from features like gemstone inventory,
                sales analytics, and customer relationship management, empowering your jewelry business to shine in the market.
              </p>
              <ul className="products-featureList">
                <li>Inventory Tracking</li>
                <li>Sales Management</li>
                <li>Order Fulfillment</li>
                <li>Gemstone Inventory</li>
                <li>Sales Analytics</li>
                <li>Customer Relationship Management</li>
                <li>User-Friendly Interface</li>
                <li>Real-Time Reporting</li>
              </ul>
            </div>
            <div className="col-lg-6 order-lg-1">
              <div className="products-featureMedia products-featureMedia--nonagon products-shade-strong" aria-label="Jewelry image">
                <div className="products-featureMediaInner">
                  <img className="products-featureImg" src="/images/products/JEWELRY_SALE_PURCHASESYSTEM.png" alt="Jewelry sale purchase system" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

