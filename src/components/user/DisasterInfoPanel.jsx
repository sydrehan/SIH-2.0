import { X, MapPin, AlertTriangle, CheckCircle, Shield } from 'lucide-react';

const DisasterInfoPanel = ({ disaster, onClose }) => {
  if (!disaster) return null;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Very High':
        return 'danger';
      case 'High':
        return 'warning';
      case 'Medium':
        return 'primary';
      default:
        return 'success';
    }
  };

  const color = getSeverityColor(disaster.severity);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className={`bg-${color}-600 text-white p-4`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">{disaster.type}</h3>
            <div className="flex items-center text-sm opacity-90">
              <MapPin className="w-4 h-4 mr-1" />
              {disaster.location}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-h-[calc(100vh-300px)] overflow-y-auto">
        {/* Severity Badge */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 bg-${color}-100 text-${color}-800 rounded-full text-sm font-medium`}>
            <AlertTriangle className="w-4 h-4 mr-1" />
            {disaster.severity} Risk
          </span>
        </div>

        {/* Basic Info */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-gray-600" />
            Information
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed">
            {disaster.info}
          </p>
        </div>

        {/* Best Practices */}
        {disaster.bestPractices && disaster.bestPractices.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-success-600" />
              Best Practices
            </h4>
            <ul className="space-y-2">
              {disaster.bestPractices.map((practice, index) => (
                <li key={index} className="flex items-start text-sm">
                  <span className="w-1.5 h-1.5 bg-success-600 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                  <span className="text-gray-700">{practice}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Safe Actions */}
        {disaster.safeActions && disaster.safeActions.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-primary-600" />
              Safe Actions
            </h4>
            <ul className="space-y-2">
              {disaster.safeActions.map((action, index) => (
                <li key={index} className="flex items-start text-sm">
                  <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                  <span className="text-gray-700">{action}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Last Updated */}
        {disaster.lastUpdated && (
          <div className="mt-6 pt-4 border-t text-xs text-gray-500">
            Last updated: {new Date(disaster.lastUpdated).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DisasterInfoPanel;
