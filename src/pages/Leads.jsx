import React, { useState, useEffect } from 'react';
import leadsData from '../data/leads.json';
import './Leads.css';

const Leads = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [leadsPerPage, setLeadsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState(['Active - Engaged']);
  const [newLead, setNewLead] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    communicationPreference: '',
    notes: '',
    leadType: ''
  });

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (footer) {
      footer.style.display = selectedLead || showCreateForm ? 'none' : 'block';
    }
  }, [selectedLead, showCreateForm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showStatusDropdown && !event.target.closest('.filter-chip-wrapper')) {
        setShowStatusDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showStatusDropdown]);

  const filteredLeads = leadsData.filter(lead => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = (
      lead.name.toLowerCase().includes(searchLower) ||
      lead.phone.toLowerCase().includes(searchLower)
    );
    
    // If no statuses selected, show all leads
    if (selectedStatuses.length === 0) {
      return matchesSearch;
    }
    
    // Check if lead matches any selected status
    const leadStatus = `${lead.status} - ${lead.statusLabel}`;
    const matchesStatus = selectedStatuses.some(status => {
      if (status === 'Unopened') {
        return lead.statusLabel === 'Unopened';
      }
      return leadStatus === status;
    });
    
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
  const startIndex = (currentPage - 1) * leadsPerPage;
  const endIndex = startIndex + leadsPerPage;
  const currentLeads = filteredLeads.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleLeadsPerPageChange = (value) => {
    setLeadsPerPage(value);
    setCurrentPage(1);
  };

  const handleCreateLead = () => {
    setShowCreateForm(true);
  };

  const handleCloseCreateForm = () => {
    setShowCreateForm(false);
    setNewLead({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      communicationPreference: '',
      notes: '',
      leadType: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewLead(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitLead = () => {
    // Create new lead object
    const newLeadData = {
      id: leadsData.length + 1,
      name: `${newLead.firstName} ${newLead.lastName}`.trim(),
      phone: newLead.phone,
      email: newLead.email,
      status: 'Active',
      statusLabel: 'New',
      lastUpdated: 'Just now',
      vehicle: 'No vehicle',
      source: newLead.leadType === 'Walk-in' ? 'Walk-in' : newLead.leadType === 'Phone' ? 'Phone Call' : 'Referral',
      sourceDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      preQualification: 'No Application',
      assignedTo: 'Torry Sessoms',
      communicationPreference: newLead.communicationPreference,
      notes: newLead.notes
    };

    // In a real app, you would save this to a backend
    // For now, we'll just add it to the local data
    leadsData.unshift(newLeadData);
    
    handleCloseCreateForm();
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 7; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 6; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const highlightText = (text, highlight) => {
    if (!highlight.trim()) {
      return text;
    }
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="highlight">{part}</mark>
      ) : (
        part
      )
    );
  };

  const toggleStatusFilter = (status) => {
    setSelectedStatuses(prev => {
      if (prev.includes(status)) {
        return prev.filter(s => s !== status);
      } else {
        return [...prev, status];
      }
    });
  };

  const statusOptions = [
    'Unopened',
    'Active - Engaged',
    'Active - New',
    'Active - Not engaged',
    'Active - Other'
  ];

  return (
    <div className={`leads-page ${selectedLead ? 'slideout-open' : ''} ${showCreateForm ? 'create-form-open' : ''}`}>
      <div className="leads-container">
      <div className="leads-header">
        <fs-heading size="Large" level="2" variant="primary" weight="semibold">Leads</fs-heading>
      </div>

      <div className="search-and-create">
        <div className="search-bar-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="search"
            id="customer-list-search-bar"
            className="search-bar"
            placeholder={selectedLead ? "Search" : "Search by name or contact info"}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="create-lead-btn" onClick={handleCreateLead}>
          <span className="plus-icon">+</span> Create lead
        </button>
      </div>

      <div className="tabs">
        <button className="tab">All</button>
        <button className="tab active">
          Active <span className="badge">{filteredLeads.length}</span>
        </button>
      </div>

      <div className="filter-chips">
        <button className="filter-chip">
          <svg className="filter-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 2.5H13M3 7H11M5 11.5H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Filter
        </button>
        <button className="filter-chip sort-btn">
          <svg className="filter-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 3.5H13M1 7H13M1 10.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Sort <span className="chevron-down">›</span>
        </button>
        <div className="filter-chip-wrapper">
          <button 
            className="filter-chip"
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
          >
            Status <span className="chevron-down">›</span>
          </button>
          {showStatusDropdown && (
            <div className="status-dropdown">
              {statusOptions.map(status => (
                <label key={status} className="status-option">
                  <input
                    type="checkbox"
                    checked={selectedStatuses.includes(status)}
                    onChange={() => toggleStatusFilter(status)}
                  />
                  <span>{status}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        <button className="filter-chip">
          Unopened
        </button>
        <button className="filter-chip">
          Has trade-in
        </button>
        <button className="filter-chip">
          Has vehicle
        </button>
        <button className="filter-chip">
          Pre-qualification <span className="chevron-down">›</span>
        </button>
        <button className="filter-chip">
          Lead age <span className="chevron-down">›</span>
        </button>
        <button className="filter-chip">
          Has duplicates
        </button>
        <button className="clear-all">Clear all</button>
        <button className="suggested-filters">
          <svg className="filter-icon" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 3.5H13M1 7H13M1 10.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Suggested (default) <span className="chevron-down">›</span>
        </button>
      </div>

      <div className="table-wrapper">
      <table className="leads-table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>STATUS</th>
            <th>LAST UPDATED</th>
            <th>VEHICLE</th>
            <th>SOURCE</th>
            <th>PRE-QUALIFICATION</th>
            <th>ASSIGNED TO</th>
          </tr>
        </thead>
        <tbody>
          {currentLeads.map((lead) => (
            <tr key={lead.id} onClick={() => setSelectedLead(lead)}>
              <td>
                <div className="name-cell">
                  <div className="name">{highlightText(lead.name, searchTerm)}</div>
                  <div className="phone">{highlightText(lead.phone, searchTerm)}</div>
                </div>
              </td>
              <td>
                <div className="status-cell">
                  <div className="status">{lead.status}</div>
                  <div className="status-label">{lead.statusLabel}</div>
                </div>
              </td>
              <td>{lead.lastUpdated}</td>
              <td>{lead.vehicle}</td>
              <td>
                <div className="source-cell">
                  <div className="source">{lead.source}</div>
                  <div className="source-date">{lead.sourceDate}</div>
                </div>
              </td>
              <td>{lead.preQualification}</td>
              <td>{lead.assignedTo}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <div className="pagination">
        {!selectedLead && (
          <div className="per-page">
            Leads per page:
            <select value={leadsPerPage} onChange={(e) => handleLeadsPerPageChange(Number(e.target.value))}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="page-info">
              {startIndex + 1}-{Math.min(endIndex, filteredLeads.length)} of {filteredLeads.length} leads
            </span>
          </div>
        )}
        {selectedLead && (
          <div className="slideout-pagination">
            <div className="slideout-page-controls">
              <button
                className="page-btn page-btn-first"
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
              >
                <span className="pipe-small">|</span>‹
              </button>
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ›
              </button>
              <button
                className="page-btn page-btn-last"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
              >
                ›<span className="pipe-small">|</span>
              </button>
            </div>
            <div className="slideout-page-info">
              {startIndex + 1}-{Math.min(endIndex, filteredLeads.length)} of {filteredLeads.length} leads
            </div>
          </div>
        )}
        {!selectedLead && (
          <div className="page-numbers">
            <button
              className="page-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ‹
            </button>
            {getPageNumbers().map((page, index) => (
              page === '...' ? (
                <span key={`ellipsis-${index}`}>...</span>
              ) : (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              )
            ))}
            <button
              className="page-btn"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              ›
            </button>
          </div>
        )}
      </div>
      </div>

      {selectedLead && (
        <div className="slideout-panel">
          <div className="slideout-header">
            <button className="back-btn" onClick={() => setSelectedLead(null)}>
              ‹
            </button>
            <div className="slideout-title">
              <h2>{selectedLead.name}</h2>
              <div className="slideout-status">
                {selectedLead.status} · {selectedLead.statusLabel}
              </div>
            </div>
            <div className="slideout-actions">
              <span className="phone-number">Phone: {selectedLead.phone}</span>
              <button className="action-btn">Email</button>
              <button className="action-btn">Text</button>
              <button className="action-btn">Send</button>
            </div>
          </div>

          <div className="slideout-tabs">
            <button className="slideout-tab active">Vehicle</button>
            <button className="slideout-tab">Trade-in</button>
            <button className="slideout-tab">Deal</button>
            <button className="slideout-tab">Hard app consent</button>
            <button className="slideout-tab">Documents</button>
          </div>

          <div className="slideout-content">
            <section className="fast-facts">
              <h3>FAST FACTS</h3>
              <div className="facts-grid">
                <div className="fact">
                  <label>Assigned to</label>
                  <div>{selectedLead.assignedTo}</div>
                </div>
                <div className="fact">
                  <label>Appointment scheduled</label>
                  <div>No</div>
                </div>
                <div className="fact">
                  <label>Created</label>
                  <div>{selectedLead.sourceDate}</div>
                </div>
                <div className="fact">
                  <label>Source</label>
                  <div>{selectedLead.source}</div>
                </div>
                <div className="fact">
                  <label>Lead source notes</label>
                  <div>Not available</div>
                </div>
                <div className="fact">
                  <label>Hard app consent</label>
                  <div>Not submitted</div>
                </div>
                <div className="fact">
                  <label>Proof of insurance</label>
                  <div>Not submitted</div>
                </div>
              </div>
            </section>

            <section className="vehicle-section">
              <div className="warning-message">
                <svg className="warning-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.86603 2.5C8.48113 1.83333 7.51887 1.83333 7.13397 2.5L1.0718 13C0.686899 13.6667 1.16803 14.5 1.93782 14.5H14.0622C14.832 14.5 15.3131 13.6667 14.9282 13L8.86603 2.5Z" fill="#DC2626"/>
                  <path d="M8 5.5V9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="8" cy="11.5" r="0.5" fill="white"/>
                </svg>
                <span>We can't find this vehicle. Please verify that it's still in your inventory before building an estimate.</span>
              </div>
              
              <div className="vehicle-card">
                <div className="vehicle-card-left">
                  <div className="vehicle-icon">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 20L14 14H34L38 20M10 20V32H38V20M10 20H38" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="16" cy="28" r="2" fill="#666"/>
                      <circle cx="32" cy="28" r="2" fill="#666"/>
                      <path d="M14 14L16 10H32L34 14" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="vehicle-info">
                    <div className="vehicle-name">{selectedLead.vehicle || '2025 Kia Niro EX'}</div>
                    <div className="vehicle-subtitle">Dealer advertised price</div>
                    <div className="vehicle-details-row">
                      <div className="detail-item">
                        <div className="detail-label">Stock #</div>
                        <div className="detail-value">{selectedLead.stockNumber || 'PS5222811'}</div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">VIN</div>
                        <div className="detail-value">{selectedLead.vin || 'KNDCR3LE3S5222811'}</div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">Condition</div>
                        <div className="detail-value">{selectedLead.condition || '-'}</div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">Mileage</div>
                        <div className="detail-value">{selectedLead.mileage || '-'}</div>
                      </div>
                      <div className="detail-item">
                        <div className="detail-label">In Stock</div>
                        <div className="detail-value">{selectedLead.inStock || '-'}</div>
                      </div>
                    </div>
                    <div className="vehicle-badges">
                      <span className="vehicle-badge">Added</span>
                      <span className="vehicle-badge">Not shared</span>
                    </div>
                  </div>
                </div>
                <div className="vehicle-card-right">
                  <div className="quotes-empty">There aren't any quotes for this vehicle</div>
                </div>
              </div>
              
              <button className="add-vehicle-btn">
                <svg className="plus-circle-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 6V14M6 10H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Add vehicle
              </button>
            </section>

            <section className="trade-in-section">
              <h3>
                <svg className="section-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 6V14M6 10H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                TRADE-IN
              </h3>
              <div className="trade-in-empty">
                <p>No trade-in added</p>
              </div>
              <div className="add-trade-in-wrapper">
                <button className="add-trade-in-btn">Add Trade-in</button>
              </div>
            </section>
          </div>

          <div className="slideout-sidebar">
            <button className="sidebar-btn">
              <span className="sidebar-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6 20C6 17 8.5 14 12 14C15.5 14 18 17 18 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="sidebar-label">Details</span>
            </button>
            <button className="sidebar-btn">
              <span className="sidebar-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="sidebar-label">Messages</span>
            </button>
            <button className="sidebar-btn">
              <span className="sidebar-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="8" y1="17" x2="12" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="sidebar-label">Notes</span>
            </button>
            <button className="sidebar-btn">
              <span className="sidebar-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="5" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="9" y1="2" x2="9" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="15" y1="2" x2="15" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="4" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </span>
              <span className="sidebar-label">Appt.</span>
            </button>
            <button className="sidebar-btn">
              <span className="sidebar-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                  <line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="8" y1="17" x2="16" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="sidebar-label">Tasks</span>
            </button>
          </div>
        </div>
      )}

      {showCreateForm && (
        <div className="create-lead-panel">
          <div className="create-lead-header">
            <h2>Create lead</h2>
            <button className="close-btn" onClick={handleCloseCreateForm}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          <div className="create-lead-content">
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={newLead.firstName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={newLead.lastName}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="phone">Phone number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={newLead.phone}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={newLead.email}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-field">
              <label>Communication preference (optional)</label>
              <div className="button-group">
                <button
                  type="button"
                  className={`option-btn ${newLead.communicationPreference === 'Call' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, communicationPreference: 'Call' }))}
                >
                  Call
                </button>
                <button
                  type="button"
                  className={`option-btn ${newLead.communicationPreference === 'Text' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, communicationPreference: 'Text' }))}
                >
                  Text
                </button>
                <button
                  type="button"
                  className={`option-btn ${newLead.communicationPreference === 'Email' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, communicationPreference: 'Email' }))}
                >
                  Email
                </button>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="notes">Notes(optional)</label>
              <textarea
                id="notes"
                name="notes"
                rows="4"
                value={newLead.notes}
                onChange={handleInputChange}
              />
              <p className="field-note">Notes containing sensitive data (SSN, credit cards, etc.) will not be saved.</p>
            </div>

            <div className="form-field">
              <label>Lead type</label>
              <div className="button-group">
                <button
                  type="button"
                  className={`option-btn ${newLead.leadType === 'Walk-in' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, leadType: 'Walk-in' }))}
                >
                  Walk-in
                </button>
                <button
                  type="button"
                  className={`option-btn ${newLead.leadType === 'Phone' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, leadType: 'Phone' }))}
                >
                  Phone
                </button>
                <button
                  type="button"
                  className={`option-btn ${newLead.leadType === 'Referral' ? 'active' : ''}`}
                  onClick={() => setNewLead(prev => ({ ...prev, leadType: 'Referral' }))}
                >
                  Referral
                </button>
              </div>
            </div>

            <p className="consent-note">
              Customer information should be provided by the customer. Check with the customer to obtain any necessary consents for the customer information and contact methods (such as call, text, email, or direct mail).
            </p>
          </div>

          <div className="create-lead-footer">
            <button className="cancel-btn" onClick={handleCloseCreateForm}>Cancel</button>
            <button className="create-btn" onClick={handleSubmitLead}>Create</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
