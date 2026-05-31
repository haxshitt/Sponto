import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Briefcase, ShieldCheck, ArrowRight, Send, Check, AlertCircle, Plus } from 'lucide-react';
import Footer from '../Components/Footer';

const PersonalDetails = ({ data, onChange, onNext, onError }) => {
  const handleNext = () => {
    if (!data.fullName || !data.phone || !data.email || !data.city || !data.pincode) {
      onError("Please fill in all required fields");
      return;
    }
    if (!/^\d{10}$/.test(data.phone)) {
      onError("Phone number must be exactly 10 digits");
      return;
    }
    if (!/^\d{6}$/.test(data.pincode)) {
      onError("Pincode must be exactly 6 digits");
      return;
    }
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-extrabold text-spontoDark mb-2">Personal Details</h2>
      <p className="text-gray-500 text-sm mb-8">Tell us about yourself so we can get in touch.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Full Name <span className="text-red-500">*</span></label>
          <input type="text" value={data.fullName} onChange={e => onChange('fullName', e.target.value)} placeholder="Rahul Sharma" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Phone Number <span className="text-red-500">*</span></label>
          <input type="tel" value={data.phone} onChange={e => onChange('phone', e.target.value.replace(/\D/g, ''))} placeholder="9876543210" maxLength="10" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Email Address <span className="text-red-500">*</span></label>
          <input type="email" value={data.email} onChange={e => onChange('email', e.target.value)} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Date of Birth</label>
          <input type="date" value={data.dob} onChange={e => onChange('dob', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-gray-500" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Gender</label>
          <div className="flex gap-2">
            {['Male', 'Female', 'Other'].map(g => (
              <button key={g} onClick={() => onChange('gender', g)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all ${data.gender === g ? 'border-primary bg-[#e8fbf3] text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Full Address</label>
          <textarea value={data.address} onChange={e => onChange('address', e.target.value)} placeholder="House no, street, area..." rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"></textarea>
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">City <span className="text-red-500">*</span></label>
          <input type="text" value={data.city} onChange={e => onChange('city', e.target.value)} placeholder="Gurugram" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Pincode <span className="text-red-500">*</span></label>
          <input type="text" value={data.pincode} onChange={e => onChange('pincode', e.target.value.replace(/\D/g, ''))} placeholder="122001" maxLength="6" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>
      </div>

      <div className="flex justify-end pt-6 border-t border-gray-50">
        <button onClick={handleNext} className="bg-[#0f172a] text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#1e293b] transition-colors shadow-lg shadow-blue-900/20">
          Continue <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const ProfessionalInfo = ({ data, onChange, onNext, onPrev, onError }) => {
  const [isAddingService, setIsAddingService] = useState(false);
  const [newService, setNewService] = useState("");

  const handleNext = () => {
    if (!data.specialization || !data.experience || data.preferredServices.length === 0) {
      onError("Please fill in all required fields");
      return;
    }
    onNext();
  };

  const toggleService = (service) => {
    const isSelected = data.preferredServices.includes(service);
    if (isSelected) {
      onChange('preferredServices', data.preferredServices.filter(s => s !== service));
    } else {
      onChange('preferredServices', [...data.preferredServices, service]);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-extrabold text-spontoDark mb-2">Professional Info</h2>
      <p className="text-gray-500 text-sm mb-8">Tell us about your skills and experience.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Specialization <span className="text-red-500">*</span></label>
          <select value={data.specialization} onChange={e => onChange('specialization', e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none bg-white">
            <option value="" disabled>Select Specialization</option>
            <option value="Two-Wheeler (Bike/Scooter)">Two-Wheeler (Bike/Scooter)</option>
            <option value="Four-Wheeler (Car)">Four-Wheeler (Car)</option>
            <option value="Both Two & Four-Wheeler">Both Two & Four-Wheeler</option>
            <option value="EV (Electric Vehicle)">EV (Electric Vehicle)</option>
            <option value="Commercial Vehicle">Commercial Vehicle</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Years of Experience <span className="text-red-500">*</span></label>
          <input type="text" value={data.experience} onChange={e => onChange('experience', e.target.value.replace(/\D/g, ''))} placeholder="e.g., 5" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Availability</label>
          <div className="flex gap-2">
            {['Part Time', 'Full Time'].map(avail => (
              <button key={avail} onClick={() => onChange('availability', avail)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all ${data.availability === avail ? 'border-primary bg-[#e8fbf3] text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                {avail}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Previous Workshop / Employer (Optional)</label>
          <input type="text" value={data.previousWorkshop} onChange={e => onChange('previousWorkshop', e.target.value)} placeholder="e.g., XYZ Auto Repairs" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Do you own a service vehicle?</label>
          <div className="flex gap-2">
            {['Yes', 'No'].map(ans => (
              <button key={ans} onClick={() => onChange('ownVehicle', ans)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-all ${data.ownVehicle === ans ? 'border-primary bg-[#e8fbf3] text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                {ans}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Preferred Services <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {Array.from(new Set(["General Repair", "Oil Change", "Battery Service", "Roadside Assistance", "Detailed Diagnosis", "Pickup & Drop", ...data.preferredServices])).map((service) => {
              const isSelected = data.preferredServices.includes(service);
              return (
                <button 
                  key={service} 
                  onClick={() => toggleService(service)}
                  className={`py-3 px-4 rounded-xl border font-semibold text-sm transition-all text-left flex items-center justify-between ${isSelected ? 'bg-[#10b981] border-[#10b981] text-white' : 'bg-white border-gray-200 text-spontoDark hover:border-primary'}`}
                >
                  {service}
                  {isSelected && <Check size={16} />}
                </button>
              );
            })}
            
            {/* Add Custom Service */}
            {isAddingService ? (
              <div className="flex items-center gap-2 w-full animate-in fade-in zoom-in-95 duration-200">
                <input 
                  type="text" 
                  value={newService} 
                  onChange={e => setNewService(e.target.value)} 
                  placeholder="Service Name" 
                  className="flex-1 min-w-0 px-3 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary text-sm"
                  onKeyDown={e => {
                    if (e.key === 'Enter' && newService.trim()) {
                      onChange('preferredServices', [...data.preferredServices, newService.trim()]);
                      setNewService("");
                      setIsAddingService(false);
                    }
                  }}
                  autoFocus
                />
                <button 
                  onClick={() => {
                    if (newService.trim()) {
                      onChange('preferredServices', [...data.preferredServices, newService.trim()]);
                      setNewService("");
                      setIsAddingService(false);
                    } else {
                      setIsAddingService(false);
                    }
                  }}
                  className="p-3 bg-primary text-white rounded-xl shrink-0"
                >
                  <Plus size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsAddingService(true)} 
                className="py-3 px-4 rounded-xl border border-dashed border-gray-300 font-semibold text-sm transition-all flex items-center justify-center gap-2 text-gray-500 hover:border-primary hover:text-primary"
              >
                <Plus size={16} /> Add More
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-gray-50">
        <button onClick={onPrev} className="text-gray-500 font-bold flex items-center gap-2 hover:text-spontoDark transition-colors">
          <ArrowLeft size={16} /> Back
        </button>
        <button onClick={handleNext} className="bg-[#0f172a] text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#1e293b] transition-colors shadow-lg shadow-blue-900/20">
          Continue <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const Verification = ({ data, onChange, onPrev, onSubmit, onError, isSubmitting }) => {
  const handleSubmit = () => {
    if (!data.aadhaar || !data.agreedToTerms) {
      onError("Please fill in all required fields and accept terms");
      return;
    }
    if (!/^\d{12}$/.test(data.aadhaar)) {
      onError("Aadhaar number must be exactly 12 digits");
      return;
    }
    onSubmit();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-extrabold text-spontoDark mb-2">Verification</h2>
      <p className="text-gray-500 text-sm mb-8">We use this info only for KYC. Your data is encrypted & secure.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-xs font-bold text-spontoDark mb-2">Aadhaar Number <span className="text-red-500">*</span></label>
          <div className="relative">
            <input type="text" value={data.aadhaar} onChange={e => onChange('aadhaar', e.target.value.replace(/\D/g, ''))} placeholder="1234 5678 9012" maxLength="12" className="w-full px-4 py-3 pl-10 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📄</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">PAN Number (Optional)</label>
          <input type="text" value={data.pan} onChange={e => onChange('pan', e.target.value)} placeholder="ABCDE1234F" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>

        <div>
          <label className="block text-xs font-bold text-spontoDark mb-2">Driving License (Optional)</label>
          <input type="text" value={data.dl} onChange={e => onChange('dl', e.target.value)} placeholder="DL-XXXXXXXXXXXXX" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
        </div>



        <div className="col-span-1 md:col-span-2 flex items-start gap-3 mt-4">
          <input type="checkbox" checked={data.agreedToTerms} onChange={e => onChange('agreedToTerms', e.target.checked)} className="mt-1 w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
          <p className="text-sm text-gray-500">
            I agree to Sponto's <span className="text-primary font-semibold underline cursor-pointer">Partner Terms</span> & <span className="text-primary font-semibold underline cursor-pointer">Privacy Policy</span>. I confirm the details provided are accurate.
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6 border-t border-gray-50">
        <button onClick={onPrev} className="text-gray-500 font-bold flex items-center gap-2 hover:text-spontoDark transition-colors">
          <ArrowLeft size={16} /> Back
        </button>
        <button onClick={handleSubmit} disabled={isSubmitting} className="bg-[#0f172a] text-white px-6 md:px-8 py-3 rounded-full font-bold flex items-center justify-center hover:bg-[#1e293b] transition-colors shadow-lg shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed">
          {isSubmitting ? (
            <span className="flex items-center gap-2">Submitting... <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div></span>
          ) : (
            <>
              <span className="md:hidden">Submit</span>
              <span className="hidden md:flex items-center gap-2">Submit Application <Send size={16} /></span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const SuccessScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative flex flex-col items-center py-4">
      {/* Success Icon */}
      <div className="w-16 h-16 bg-[#e8fbf3] rounded-full flex items-center justify-center mb-6">
        <div className="w-8 h-8 border-[3px] border-primary rounded-full flex items-center justify-center">
          <Check size={16} strokeWidth={4} className="text-primary" />
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-spontoDark mb-4">
        Welcome to <span className="text-primary">Sponto!</span>
      </h2>

      <p className="text-gray-500 text-center max-w-sm mb-10 text-sm">
        Your application has been received. Our partnership team will verify your details and reach out within <span className="font-bold text-spontoDark">24 hours</span>.
      </p>

      {/* Next Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-10">
        <div className="bg-[#e8fbf3]/50 border border-green-50 rounded-xl p-4">
          <p className="text-[9px] font-bold text-primary tracking-widest uppercase mb-1">Step 1</p>
          <p className="font-bold text-spontoDark text-sm">Verification</p>
        </div>
        <div className="bg-[#e8fbf3]/50 border border-green-50 rounded-xl p-4">
          <p className="text-[9px] font-bold text-primary tracking-widest uppercase mb-1">Step 2</p>
          <p className="font-bold text-spontoDark text-sm">Training</p>
        </div>
        <div className="bg-[#e8fbf3]/50 border border-green-50 rounded-xl p-4">
          <p className="text-[9px] font-bold text-primary tracking-widest uppercase mb-1">Step 3</p>
          <p className="font-bold text-spontoDark text-sm">Go Live</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-3 w-full">
        <button onClick={() => navigate('/')} className="bg-[#0f172a] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#1e293b] transition-colors shadow-lg shadow-blue-900/20 flex-1">
          Back to Home
        </button>
        <button onClick={() => navigate('/partner')} className="bg-white border border-gray-200 text-spontoDark px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-50 transition-colors flex-1">
          Partner Page
        </button>
      </div>
    </div>
  );
};

const PartnerRegistration = () => {
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [successToast, setSuccessToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '', phone: '', email: '', dob: '', gender: 'Male', address: '', city: '', pincode: '',
    specialization: 'Two-Wheeler (Bike/Scooter)', experience: '', availability: 'Full Time', previousWorkshop: '', ownVehicle: 'Yes', preferredServices: [],
    aadhaar: '', pan: '', dl: '', agreedToTerms: false
  });

  const handleChange = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const showError = (msg) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(""), 3000);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Send data to Google Apps Script Web App
      const response = await fetch("https://script.google.com/macros/s/AKfycbzHa9D_SoY1eiyJGdkoiSOowClaWmnptCU-NX6WQrgQZT6fw8xDcSpsMHJjYZZ5_m63XA/exec", {
        method: "POST",
        // Using text/plain prevents CORS preflight issues for simple Apps Script web apps
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.result === "success") {
        setStep(4);
        setSuccessToast(true);
        setTimeout(() => setSuccessToast(false), 2000);
      } else {
        showError("Failed to submit application. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      showError("A network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col relative">
      
      {/* Global Error Toast */}
      {errorMsg && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-[#3b0a0a] border border-[#5c1313] text-[#fca5a5] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-[#fca5a5] text-[#3b0a0a] flex items-center justify-center flex-shrink-0">
              <AlertCircle size={14} strokeWidth={3} />
            </div>
            <span className="font-semibold text-sm">{errorMsg}</span>
          </div>
        </div>
      )}

      {/* Registration Navbar (Matched Padding) */}
      <div className="bg-white border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link to="/partner" className="flex items-center gap-2 text-spontoDark font-semibold text-sm hover:text-primary transition-colors">
            <ArrowLeft size={16} />
            <span className="hidden md:inline">Back to Partner Page</span>
          </Link>

          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
            <span className="text-xl font-extrabold text-primary leading-none">Sponto</span>
            <span className="text-[8px] font-bold text-gray-500 tracking-[0.2em] uppercase mt-1">Registration</span>
          </div>

          <Link to="/partner" className="text-gray-500 font-semibold text-sm hover:text-spontoDark transition-colors">
            Exit
          </Link>
        </nav>
      </div>

      {/* Main Content Wrapper */}
      <div className="flex-1 w-full flex flex-col items-center px-4 py-8 md:py-12 relative">
        
        {/* Success Toast (Absolute between Nav and Success Modal) */}
        {successToast && (
          <div className="absolute top-4 z-[60] bg-[#0a2316] text-white px-6 py-3 rounded-xl flex items-center gap-3 shadow-2xl animate-in slide-in-from-top-4 fade-in duration-300">
            <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
              <Check size={12} strokeWidth={4} />
            </div>
            <span className="text-sm font-semibold">Application submitted successfully!</span>
          </div>
        )}

        {step < 4 && (
          <>
            <div className="text-center mb-8">
              <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
                Partner Registration
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-spontoDark mb-3">
                Join the <span className="text-primary">Sponto</span> Network
              </h1>
              <p className="text-gray-500 text-sm">Complete the 3-step registration to start earning.</p>
            </div>

            <div className="flex items-center justify-center mb-10 max-w-xl w-full">
              {/* Step 1 */}
              <div className="flex flex-col items-center relative z-10 w-20">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${step >= 1 ? 'bg-[#0f172a] border-[#0f172a] text-white' : 'bg-white border-gray-200 text-gray-400'}`}>
                  <User size={20} />
                </div>
                <span className={`text-[10px] font-bold mt-3 text-center absolute -bottom-5 w-24 ${step >= 1 ? 'text-spontoDark' : 'text-gray-400'}`}>Personal Details</span>
              </div>
              {/* Line 1 */}
              <div className={`flex-1 h-px mx-0 transition-colors duration-300 ${step >= 2 ? 'bg-[#0f172a]' : 'bg-gray-200'}`}></div>
              {/* Step 2 */}
              <div className="flex flex-col items-center relative z-10 w-20">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${step >= 2 ? 'bg-[#0f172a] border-[#0f172a] text-white' : 'bg-white border-gray-200 text-spontoDark'}`}>
                  <Briefcase size={20} />
                </div>
                <span className={`text-[10px] font-bold mt-3 text-center absolute -bottom-5 w-24 ${step >= 2 ? 'text-spontoDark' : 'text-gray-400'}`}>Professional Info</span>
              </div>
              {/* Line 2 */}
              <div className={`flex-1 h-px mx-0 transition-colors duration-300 ${step >= 3 ? 'bg-[#0f172a]' : 'bg-gray-200'}`}></div>
              {/* Step 3 */}
              <div className="flex flex-col items-center relative z-10 w-20">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${step >= 3 ? 'bg-[#0f172a] border-[#0f172a] text-white' : 'bg-white border-gray-200 text-spontoDark'}`}>
                  <ShieldCheck size={20} />
                </div>
                <span className={`text-[10px] font-bold mt-3 text-center absolute -bottom-5 w-24 ${step >= 3 ? 'text-spontoDark' : 'text-gray-400'}`}>Verification</span>
              </div>
            </div>
          </>
        )}

        {/* Dynamic Form Container Width depending on step */}
        <div className={`bg-white rounded-[30px] p-8 md:p-10 shadow-xl border border-gray-50 mb-6 transition-all duration-300 ${step === 4 ? 'max-w-xl w-full mt-12' : 'max-w-5xl w-full'}`}>
          {step === 1 && <PersonalDetails data={formData} onChange={handleChange} onNext={() => setStep(2)} onError={showError} />}
          {step === 2 && <ProfessionalInfo data={formData} onChange={handleChange} onNext={() => setStep(3)} onPrev={() => setStep(1)} onError={showError} />}
          {step === 3 && <Verification data={formData} onChange={handleChange} onPrev={() => setStep(2)} onSubmit={handleFinalSubmit} onError={showError} isSubmitting={isSubmitting} />}
          {step === 4 && <SuccessScreen />}
        </div>
        
        {step < 4 && (
          <p className="text-center text-xs font-semibold text-gray-400 mb-2">
            Your information is encrypted and used only for partner verification.
          </p>
        )}

      </div>
      
      <Footer />
    </div>
  );
};

export default PartnerRegistration;
