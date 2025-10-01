
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { analyzePregnancyRisks, AiRiskFactor } from '../../services/geminiService';

const Stepper: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => (
  <div className="flex items-center justify-center mb-6">
    {Array.from({ length: totalSteps }).map((_, index) => (
      <React.Fragment key={index}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${index + 1 <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
          {index + 1}
        </div>
        {index < totalSteps - 1 && <div className={`flex-auto h-0.5 transition-colors ${index + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />}
      </React.Fragment>
    ))}
  </div>
);

const AddMother: React.FC = () => {
  // FIX: Used useNavigate for navigation.
  const navigate = useNavigate();
  const { addMother } = useAppContext();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', phone: '', dob: '', lmp: '' });
  const [notes, setNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiRisks, setAiRisks] = useState<AiRiskFactor[]>([]);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!notes.trim()) {
      setError('Please enter some notes to analyze.');
      return;
    }
    setError('');
    setIsAnalyzing(true);
    setAiRisks([]);
    try {
      const result = await analyzePregnancyRisks(notes);
      if (result) {
        setAiRisks(result.risks.filter(r => r.isPresent));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = () => {
    // Calculate EDD: LMP + 280 days
    let edd: string | undefined = undefined;
    if (formData.lmp) {
      const lmpDate = new Date(formData.lmp);
      lmpDate.setDate(lmpDate.getDate() + 280);
      edd = lmpDate.toISOString().split('T')[0];
    }
    addMother({ name: formData.name, phone: formData.phone, dob: formData.dob, edd });
    navigate('/patients');
  };

  const Step1 = () => (
    <Card>
      <h2 className="text-xl font-bold mb-4">Step 1: Basic Info</h2>
      <div className="space-y-4">
        <Input label="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
        <Input label="Phone" type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
        <Input label="Date of Birth" type="date" value={formData.dob} onChange={e => setFormData({ ...formData, dob: e.target.value })} />
      </div>
    </Card>
  );

  const Step2 = () => (
    <Card>
      <h2 className="text-xl font-bold mb-4">Step 2: Pregnancy & Risk Assessment</h2>
      <Input label="Last Menstrual Period (LMP)" type="date" value={formData.lmp} onChange={e => setFormData({ ...formData, lmp: e.target.value })} />
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes on Mother's Condition</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={4}
          className="w-full p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g., 'Feeling very tired, sometimes gets dizzy. Complains of headaches. Blood pressure was a bit high last month.'"
        ></textarea>
        <Button onClick={handleAnalyze} isLoading={isAnalyzing} variant="secondary" className="mt-2">
            Analyze Risk with AI
        </Button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        {aiRisks.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-bold text-blue-800">AI Suggested Risks:</h4>
                <ul className="list-disc list-inside mt-2 text-sm text-blue-700">
                    {aiRisks.map(risk => <li key={risk.id}><b>{risk.label}:</b> {risk.reasoning}</li>)}
                </ul>
            </div>
        )}
      </div>
    </Card>
  );

  const Step3 = () => (
     <Card>
      <h2 className="text-xl font-bold mb-4">Step 3: Review & Save</h2>
      <div className="space-y-2 text-gray-700">
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
        <p><strong>DOB:</strong> {formData.dob}</p>
        <p><strong>LMP:</strong> {formData.lmp}</p>
        {aiRisks.length > 0 && <p><strong>Identified Risks:</strong> {aiRisks.map(r => r.label).join(', ')}</p>}
      </div>
    </Card>
  );

  return (
    <div>
      <TopBar title="Add Mother" showBack />
      <PageWrapper>
        <Stepper currentStep={step} totalSteps={3} />
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
        <div className="flex justify-between mt-6">
          {step > 1 && <Button variant="secondary" onClick={() => setStep(s => s - 1)}>Back</Button>}
          <div className="flex-grow ml-2">
            {step < 3 && <Button onClick={() => setStep(s => s + 1)}>Next</Button>}
            {step === 3 && <Button onClick={handleSave}>Save Mother</Button>}
          </div>
        </div>
      </PageWrapper>
    </div>
  );
};

export default AddMother;
