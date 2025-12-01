import KPICharts from './KPICharts';
import TopClientsTable from './TopClientsTable';
import SalesByStoreChart from './SalesByStoreChart';
import './App.css';
import BrandsBarChart from './BrandsBarChart';
import TopSubClassesBarChart from './TopSubClassesBarChart';
import TopClientsScoreBarChart from './TopClientsScoreBarChart';
import ClientsByCityTable from './ClientsByCityTable';
import ClientsByStateMap from './ClientsByStateMap';


function App() {
  return (
    <div className="App">
      <section className="carousel-section">
        {/* Preview Section (expand on card click, static for now) */}
        <div className="template-preview" style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1800px', margin: '0 auto' }}>
          <h3>Top 75% Revenue Clients Dashboard</h3>
          <KPICharts />
          {/* Top Clients (Scored) Table */}
          <div className="top-clients-section">
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Top Clients (Scored)</h4>
            <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', margin: '0 auto' }}>
              <TopClientsTable />
            </div>
          </div>
          {/* Sales by Store Bar Chart */}
          <div className="sales-by-store-section" style={{ width: '100%' }}>
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Sales by Store</h4>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', width: '100%' }}>
                <SalesByStoreChart />
              </div>
            </div>
          </div>
          {/* Top 10 Brands by Sales Vertical Bar Chart */}
          <div className="brands-by-sales-section">
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Top 10 Brands by Sales</h4>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', width: '100%' }}>
                <BrandsBarChart />
              </div>
            </div>
          </div>
          {/* Top Sub-Classes by Sales Bar Chart */}
          <div className="subclasses-by-sales-section" style={{ width: '100%' }}>
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Top Sub-Classes by Sales</h4>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', width: '100%' }}>
                <TopSubClassesBarChart />
              </div>
            </div>
          </div>
          {/* Top 15 Clients by Client Score Horizontal Bar Chart */}
          <div className="clients-score-bar-section" style={{ width: '100%' }}>
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Top 15 Clients by Client Score</h4>
            <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', width: '100%' }}>
                <TopClientsScoreBarChart />
              </div>
            </div>
          </div>
          {/* Clients by City Table */}
          <div className="clients-by-city-section">
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Clients by City</h4>
            <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', margin: '0 auto' }}>
              <ClientsByCityTable />
            </div>
          </div>
          {/* Clients by State US Map Heatmap */}
          <div className="clients-by-state-section">
            <h4 style={{ fontSize: '1.35rem', fontWeight: 600, color: '#333' }}>Clients by State</h4>
            <div style={{ background: '#fff', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '2rem', maxWidth: '1700px', margin: '0 auto', textAlign: 'center' }}>
              <ClientsByStateMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
