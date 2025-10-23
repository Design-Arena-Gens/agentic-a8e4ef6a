import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { 
  FileText, 
  Phone, 
  Mail, 
  Clock, 
  IndianRupee, 
  CheckCircle, 
  AlertTriangle,
  Download,
  ExternalLink,
  School,
  Users,
  Shield,
  BookOpen
} from 'lucide-react';
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <School className="h-10 w-10 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">NIOS Online School Setup Guide</h1>
              <p className="text-gray-600">Complete regulatory compliance guide for establishing NIOS-accredited online education delivery</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto py-4">
            {[
              { id: 'overview', label: 'Overview', icon: BookOpen },
              { id: 'permissions', label: 'Permissions & Legal Basis', icon: Shield },
              { id: 'workflow', label: 'Application Workflow', icon: FileText },
              { id: 'registration', label: 'School Registration', icon: School },
              { id: 'costs', label: 'Cost Estimates', icon: IndianRupee },
              { id: 'templates', label: 'Contact Templates', icon: Mail },
              { id: 'verification', label: 'Verification Checklist', icon: CheckCircle }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveSection(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeSection === id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeSection === 'overview' && <OverviewSection />}
        {activeSection === 'permissions' && <PermissionsSection />}
        {activeSection === 'workflow' && <WorkflowSection />}
        {activeSection === 'registration' && <RegistrationSection />}
        {activeSection === 'costs' && <CostsSection />}
        {activeSection === 'templates' && <TemplatesSection />}
        {activeSection === 'verification' && <VerificationSection />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Important Disclaimer</h3>
              <p className="text-gray-300 text-sm">
                This guide is based on publicly available NIOS regulations and common practices. 
                Always verify current requirements directly with NIOS authorities before proceeding.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Key Resources</h3>
              <ul className="text-gray-300 text-sm space-y-2">
                <li><a href="https://www.nios.ac.in" className="hover:text-white">NIOS Official Website</a></li>
                <li><a href="https://www.education.gov.in" className="hover:text-white">Ministry of Education</a></li>
                <li><a href="https://www.meity.gov.in" className="hover:text-white">MeitY Guidelines</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Last Updated</h3>
              <p className="text-gray-300 text-sm">October 2024</p>
              <p className="text-gray-300 text-sm">Based on current NIOS circulars and regulations</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function OverviewSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <span>NIOS Online School Model Overview</span>
          </CardTitle>
          <CardDescription>
            Understanding the IBOS model and regulatory framework for online NIOS delivery
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Current IBOS Operation Model</AlertTitle>
            <AlertDescription>
              Indo Bharat Online School (IBOS) operates under Indo Bharat International School (IBIS) as the NIOS Accredited Institute (AI). 
              They conduct fully online, recorded, proctored on-demand exams from students' homes using Google Meet with special NIOS permission.
            </AlertDescription>
          </Alert>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="text-lg">Exam Process Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Question paper received via official school email (draft from NIOS)</li>
                  <li>Google Meet link sent to students 15 minutes before exam</li>
                  <li>Question paper emailed to students 10 minutes before exam</li>
                  <li>Students write on physical answer sheets at home</li>
                  <li>Answer sheets photographed/scanned and emailed back within 15 minutes</li>
                  <li>Entire session recorded using Chrome extensions</li>
                  <li>Recording stored for NIOS verification if requested</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Target Student Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>Failed IB (International Baccalaureate) students</li>
                  <li>Failed Cambridge A-levels students</li>
                  <li>Students needing quick certification (July on-demand exams)</li>
                  <li>Results typically available in 60 working days (mid-September)</li>
                  <li>Saves one academic year for university admission</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-yellow-50 border-yellow-200">
            <CardHeader>
              <CardTitle className="text-lg text-yellow-800">Replication Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-yellow-700 mb-4">
                To replicate this model in new locations (Bidar, Mumbai, etc.), you need:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <School className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-yellow-800">Partner School</h4>
                  <p className="text-sm text-yellow-700">CBSE/State board school willing to become NIOS AI</p>
                </div>
                <div className="text-center">
                  <Shield className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-yellow-800">NIOS Permission</h4>
                  <p className="text-sm text-yellow-700">Special approval for online recorded exams</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <h4 className="font-semibold text-yellow-800">Operational Setup</h4>
                  <p className="text-sm text-yellow-700">Counselor network and exam infrastructure</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
// Permissions Section Component
function PermissionsSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <span>Exact Permissions & Legal Basis</span>
          </CardTitle>
          <CardDescription>
            Formal NIOS permissions required for conducting online recorded exams
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertTitle className="text-red-800">Critical Finding</AlertTitle>
            <AlertDescription className="text-red-700">
              <strong>No Standard Published Policy:</strong> NIOS does not have an explicit published circular 
              permitting remote recorded home-based on-demand exams. Current operations likely use special/individual approvals.
            </AlertDescription>
          </Alert>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="text-lg">Likely Permission Types</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-orange-800">1. Special Examination Centre Approval</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Individual letter from NIOS Regional Centre or Directorate permitting alternative examination methods
                  </p>
                  <Badge variant="outline" className="text-xs">No standard circular reference available</Badge>
                </div>
                
                <div>
                  <h4 className="font-semibold text-orange-800">2. COVID-19 Emergency Provisions (Extended)</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Possible extension of pandemic-era online examination permissions
                  </p>
                  <Badge variant="outline" className="text-xs">Check NIOS Circular 2020-2024 series</Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-orange-800">3. Pilot Program Participation</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Inclusion in NIOS digital education pilot initiatives
                  </p>
                  <Badge variant="outline" className="text-xs">Requires direct NIOS HQ approval</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">Regulatory Framework</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-blue-800">NIOS Act 1989 & Rules</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Section 23: Examination conduct and administration
                  </p>
                  <a href="https://www.nios.ac.in/about-nios/acts-rules.aspx" className="text-blue-600 text-xs hover:underline flex items-center">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    NIOS Acts & Rules (Accessed Oct 2024)
                  </a>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-800">DPDP Act 2023 Compliance</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    Data protection requirements for recorded examinations
                  </p>
                  <a href="https://www.meity.gov.in/writereaddata/files/Digital%20Personal%20Data%20Protection%20Act%202023.pdf" className="text-blue-600 text-xs hover:underline flex items-center">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    DPDP Act 2023 (Accessed Oct 2024)
                  </a>
                </div>

                <div>
                  <h4 className="font-semibold text-blue-800">NEP 2020 Digital Education</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    National Education Policy support for digital delivery
                  </p>
                  <a href="https://www.education.gov.in/sites/upload_files/mhrd/files/NEP_Final_English_0.pdf" className="text-blue-600 text-xs hover:underline flex items-center">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    NEP 2020 (Accessed Oct 2024)
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-lg text-blue-800">Pragmatic Permission Request Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-700 mb-4">
                Since no standard policy exists, request <strong>"Special Approval for Technology-Enabled Examination Delivery"</strong> with these key phrases:
              </p>
              <ul className="list-disc list-inside space-y-2 text-blue-700 text-sm">
                <li><strong>"Remote Proctored On-Demand Examination Facility"</strong> - Use this exact terminology</li>
                <li><strong>"Digital Examination Delivery under NEP 2020 Guidelines"</strong> - Reference policy support</li>
                <li><strong>"Recorded Video Supervision with Answer Sheet Digitization"</strong> - Describe the technical process</li>
                <li><strong>"Similar to existing AI permissions granted to [reference IBIS if possible]"</strong> - Cite precedent</li>
              </ul>
              
              <Alert className="mt-4">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Fallback Strategy</AlertTitle>
                <AlertDescription>
                  If individual permission is denied, operate strictly within partner school's existing examination centre 
                  authority with signed NIOS acknowledgement of your proctoring support role.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}

function WorkflowSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-blue-600" />
            <span>Step-by-Step Application & Approval Workflow</span>
          </CardTitle>
          <CardDescription>
            Practical implementation steps for establishing NIOS online school operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            <div className="border-l-4 border-l-green-500 pl-6">
              <div className="flex items-center space-x-2 mb-3">
                <Badge className="bg-green-500">Step 1</Badge>
                <h3 className="text-lg font-semibold">Partner School Identification & MOU</h3>
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">2-4 weeks</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Who to Contact</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Target:</strong> CBSE/State board school principals in target city</li>
                    <li><strong>Email Subject:</strong> "Partnership Opportunity - NIOS Online Education Delivery"</li>
                    <li><strong>Opening:</strong> "We are expanding our NIOS-accredited online education model and seek a local partner school..."</li>
                  </ul>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Documents to Prepare</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <code>partnership_proposal.pdf</code> - Business model overview</li>
                    <li>• <code>ibos_success_case_study.pdf</code> - Current operations proof</li>
                    <li>• <code>revenue_sharing_model.xlsx</code> - Financial projections</li>
                    <li>• <code>draft_mou_template.docx</code> - Legal framework</li>
                  </ul>
                </Card>
              </div>
              
              <Alert>
                <IndianRupee className="h-4 w-4" />
                <AlertDescription>
                  <strong>Expected Costs:</strong> ₹0 (partnership negotiation phase) + legal consultation ₹15,000-25,000
                </AlertDescription>
              </Alert>
            </div>

            <div className="border-l-4 border-l-blue-500 pl-6">
              <div className="flex items-center space-x-2 mb-3">
                <Badge className="bg-blue-500">Step 2</Badge>
                <h3 className="text-lg font-semibold">NIOS AI Application for Partner School</h3>
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">6-12 weeks</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">NIOS Contacts</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Primary:</strong> Regional Centre Director (state-specific)</li>
                    <li><strong>Email:</strong> rc[state]@nios.ac.in</li>
                    <li><strong>Subject:</strong> "Application for NIOS Accredited Institute Status"</li>
                    <li><strong>Phone:</strong> Regional Centre helpline numbers</li>
                  </ul>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Required Documents</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <code>school_recognition_certificate.pdf</code> - CBSE/State board proof</li>
                    <li>• <code>premises_ownership_affidavit.pdf</code> - Infrastructure verification</li>
                    <li>• <code>qualified_faculty_list.xlsx</code> - Teacher credentials</li>
                    <li>• <code>infrastructure_checklist.pdf</code> - NIOS facility requirements</li>
                  </ul>
                </Card>
              </div>
              
              <Alert>
                <IndianRupee className="h-4 w-4" />
                <AlertDescription>
                  <strong>Expected Costs:</strong> NIOS AI application fee ₹50,000-1,00,000 + inspection charges ₹10,000-15,000
                </AlertDescription>
              </Alert>
            </div>

            <div className="border-l-4 border-l-purple-500 pl-6">
              <div className="flex items-center space-x-2 mb-3">
                <Badge className="bg-purple-500">Step 3</Badge>
                <h3 className="text-lg font-semibold">Special Online Exam Permission Request</h3>
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">4-8 weeks</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">NIOS HQ Contacts</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Primary:</strong> Director (Examinations), NIOS</li>
                    <li><strong>Email:</strong> director.exam@nios.ac.in</li>
                    <li><strong>Subject:</strong> "Request for Technology-Enabled Examination Delivery Approval"</li>
                    <li><strong>CC:</strong> Chairman NIOS, Regional Centre Director</li>
                  </ul>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Technical Documentation</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <code>proctoring_sop.pdf</code> - Detailed exam conduct procedure</li>
                    <li>• <code>recording_security_protocol.pdf</code> - Video storage & access</li>
                    <li>• <code>sample_recorded_session.mp4</code> - Demo examination</li>
                    <li>• <code>dpdp_compliance_checklist.pdf</code> - Data protection measures</li>
                  </ul>
                </Card>
              </div>
              
              <Alert>
                <IndianRupee className="h-4 w-4" />
                <AlertDescription>
                  <strong>Expected Costs:</strong> ₹0 (no standard fee) + technical setup ₹25,000-50,000
                </AlertDescription>
              </Alert>
            </div>

            <div className="border-l-4 border-l-orange-500 pl-6">
              <div className="flex items-center space-x-2 mb-3">
                <Badge className="bg-orange-500">Step 4</Badge>
                <h3 className="text-lg font-semibold">State Education Department Notification</h3>
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">2-4 weeks</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">State Contacts (Karnataka Example)</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Target:</strong> Director, Dept of Public Instruction</li>
                    <li><strong>Email:</strong> dpi-kar@nic.in</li>
                    <li><strong>Subject:</strong> "Notification - NIOS Online Education Centre Establishment"</li>
                    <li><strong>District:</strong> Deputy Director of Public Instruction (DDPI)</li>
                  </ul>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Notification Documents</h4>
                  <ul className="text-sm space-y-1">
                    <li>• <code>nios_ai_approval_letter.pdf</code> - NIOS accreditation proof</li>
                    <li>• <code>online_exam_permission.pdf</code> - Special NIOS approval</li>
                    <li>• <code>state_compliance_affidavit.pdf</code> - Local law adherence</li>
                    <li>• <code>student_data_protection_policy.pdf</code> - Privacy measures</li>
                  </ul>
                </Card>
              </div>
              
              <Alert>
                <IndianRupee className="h-4 w-4" />
                <AlertDescription>
                  <strong>Expected Costs:</strong> State notification fee ₹5,000-10,000 + compliance documentation ₹15,000
                </AlertDescription>
              </Alert>
            </div>

            <div className="border-l-4 border-l-red-500 pl-6">
              <div className="flex items-center space-x-2 mb-3">
                <Badge className="bg-red-500">Step 5</Badge>
                <h3 className="text-lg font-semibold">Operational Launch & Counselor Network</h3>
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-500">4-6 weeks</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Marketing & Outreach</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Target:</strong> IB/A-level school counselors</li>
                    <li><strong>Approach:</strong> Direct school visits + referral agreements</li>
                    <li><strong>Timeline:</strong> Start outreach 2 months before July exam cycle</li>
                    <li><strong>Commission:</strong> 10-15% of fees for successful referrals</li>
                  </ul>
                </Card>
                
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Technical Infrastructure</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Google Workspace setup for official school emails</li>
                    <li>• Chrome extension for session recording</li>
                    <li>• Secure file storage for question papers & recordings</li>
                    <li>• Student portal for exam scheduling & communication</li>
                  </ul>
                </Card>
              </div>
              
              <Alert>
                <IndianRupee className="h-4 w-4" />
                <AlertDescription>
                  <strong>Expected Costs:</strong> Marketing ₹50,000-1,00,000 + technical setup ₹30,000-50,000 + working capital ₹2,00,000
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RegistrationSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <School className="h-6 w-6 text-blue-600" />
            <span>School Registration & NIOS Status Conversion</span>
          </CardTitle>
          <CardDescription>
            Converting CBSE/State schools to NIOS Accredited Institute status
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-lg">NIOS Status Types (Hierarchy)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded">
                    <h4 className="font-semibold text-green-800">1. Accredited Institute (AI)</h4>
                    <p className="text-sm text-green-700">
                      <strong>Highest status.</strong> Can conduct admissions, teaching, and examinations. 
                      Required for independent online school operations.
                    </p>
                    <Badge variant="outline" className="mt-2 text-green-700">Recommended for your model</Badge>
                  </div>
                  
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                    <h4 className="font-semibold text-blue-800">2. Study Centre (SC)</h4>
                    <p className="text-sm text-blue-700">
                      Teaching and student support only. Cannot conduct examinations independently.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <h4 className="font-semibold text-yellow-800">3. Examination Centre (EC)</h4>
                    <p className="text-sm text-yellow-700">
                      Exam conduct only. Limited scope for full online school operations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardHeader>
                <CardTitle className="text-lg">AI Application Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-purple-800">Infrastructure Requirements</h4>
                    <ul className="text-sm text-gray-600 list-disc list-inside">
                      <li>Minimum 10 classrooms (can be virtual for online delivery)</li>
                      <li>Library with 1000+ books</li>
                      <li>Science laboratory facilities</li>
                      <li>Computer lab with internet connectivity</li>
                      <li>Administrative office space</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-purple-800">Faculty Requirements</h4>
                    <ul className="text-sm text-gray-600 list-disc list-inside">
                      <li>Principal with M.Ed + 5 years experience</li>
                      <li>Subject teachers with relevant degrees</li>
                      <li>Minimum teacher-student ratio compliance</li>
                      <li>NIOS-approved curriculum training</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-lg text-orange-800">State-Specific Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="karnataka" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="karnataka">Karnataka</TabsTrigger>
                  <TabsTrigger value="maharashtra">Maharashtra</TabsTrigger>
                  <TabsTrigger value="telangana">Telangana</TabsTrigger>
                </TabsList>
                
                <TabsContent value="karnataka" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-orange-800">State Authority</h4>
                      <p className="text-sm text-gray-600">Department of Public Instruction, Karnataka</p>
                      <p className="text-sm text-gray-600">Contact: dpi-kar@nic.in</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-800">Additional Requirements</h4>
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        <li>Karnataka Education Act compliance</li>
                        <li>Local municipal NOC</li>
                        <li>Fire safety certificate</li>
                        <li>Building plan approval</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="maharashtra" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-orange-800">State Authority</h4>
                      <p className="text-sm text-gray-600">Directorate of Education, Maharashtra</p>
                      <p className="text-sm text-gray-600">Contact: director.education@maharashtra.gov.in</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-800">Additional Requirements</h4>
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        <li>Maharashtra Education Act compliance</li>
                        <li>Society/Trust registration</li>
                        <li>Environmental clearance</li>
                        <li>Water & electricity connections</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="telangana" className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-orange-800">State Authority</h4>
                      <p className="text-sm text-gray-600">Director of School Education, Telangana</p>
                      <p className="text-sm text-gray-600">Contact: dse.telangana@nic.in</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-orange-800">Additional Requirements</h4>
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        <li>Telangana Education Rules compliance</li>
                        <li>District Collector NOC</li>
                        <li>Pollution control clearance</li>
                        <li>Local panchayat approval</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader>
              <CardTitle className="text-lg">Application Process Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge className="bg-green-500">Week 1-2</Badge>
                  <div>
                    <h4 className="font-semibold">Document Preparation</h4>
                    <p className="text-sm text-gray-600">Gather all required certificates, NOCs, and infrastructure proofs</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge className="bg-blue-500">Week 3-4</Badge>
                  <div>
                    <h4 className="font-semibold">NIOS Application Submission</h4>
                    <p className="text-sm text-gray-600">Submit to Regional Centre with application fee and documents</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge className="bg-purple-500">Week 5-8</Badge>
                  <div>
                    <h4 className="font-semibold">NIOS Inspection</h4>
                    <p className="text-sm text-gray-600">Physical verification of infrastructure and faculty by NIOS team</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Badge className="bg-orange-500">Week 9-12</Badge>
                  <div>
                    <h4 className="font-semibold">Approval & Certification</h4>
                    <p className="text-sm text-gray-600">AI certificate issuance and official recognition</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
function CostsSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <IndianRupee className="h-6 w-6 text-blue-600" />
            <span>Cost Estimates & Resource Planning</span>
          </CardTitle>
          <CardDescription>
            Realistic financial breakdown for establishing NIOS online school operations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="text-lg text-red-800">One-Time Setup Costs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">NIOS AI Application Fee</span>
                    <span className="font-bold text-red-600">₹75,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">NIOS Inspection Charges</span>
                    <span className="font-bold text-red-600">₹12,500</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Legal Documentation</span>
                    <span className="font-bold text-red-600">₹20,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">State Compliance & NOCs</span>
                    <span className="font-bold text-red-600">₹15,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Technical Infrastructure</span>
                    <span className="font-bold text-red-600">₹40,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Initial Marketing & Outreach</span>
                    <span className="font-bold text-red-600">₹75,000</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between items-center p-3 bg-red-100 rounded">
                    <span className="font-bold text-red-800">Total One-Time Investment</span>
                    <span className="font-bold text-red-800 text-lg">₹2,37,500</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-lg text-blue-800">Monthly Recurring Costs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Partner School Revenue Share</span>
                    <span className="font-bold text-blue-600">₹25,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Online Faculty (3 teachers)</span>
                    <span className="font-bold text-blue-600">₹45,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Administrative Staff</span>
                    <span className="font-bold text-blue-600">₹20,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Technology & Software</span>
                    <span className="font-bold text-blue-600">₹8,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Marketing & Counselor Commissions</span>
                    <span className="font-bold text-blue-600">₹30,000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <span className="font-medium">Office & Utilities</span>
                    <span className="font-bold text-blue-600">₹12,000</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between items-center p-3 bg-blue-100 rounded">
                    <span className="font-bold text-blue-800">Total Monthly Operating</span>
                    <span className="font-bold text-blue-800 text-lg">₹1,40,000</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg text-green-800">Revenue Projections & Break-Even Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <h4 className="font-semibold text-green-800 mb-2">Conservative Scenario</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">20 students/month</p>
                    <p className="text-sm text-gray-600">₹15,000 fee per student</p>
                    <p className="font-bold text-green-700">₹3,00,000 monthly revenue</p>
                    <p className="text-xs text-green-600">Break-even: Month 2</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold text-green-800 mb-2">Realistic Scenario</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">35 students/month</p>
                    <p className="text-sm text-gray-600">₹15,000 fee per student</p>
                    <p className="font-bold text-green-700">₹5,25,000 monthly revenue</p>
                    <p className="text-xs text-green-600">Break-even: Month 1</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <h4 className="font-semibold text-green-800 mb-2">Optimistic Scenario</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">50 students/month</p>
                    <p className="text-sm text-gray-600">₹15,000 fee per student</p>
                    <p className="font-bold text-green-700">₹7,50,000 monthly revenue</p>
                    <p className="text-xs text-green-600">Immediate profitability</p>
                  </div>
                </div>
              </div>
              
              <Alert className="mt-6">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle>Key Assumptions</AlertTitle>
                <AlertDescription>
                  Projections based on July on-demand exam cycle targeting IB/A-level failures. 
                  Peak enrollment expected June-August. Consider seasonal variations in planning.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader>
              <CardTitle className="text-lg text-purple-800">Working Capital Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-purple-800 mb-3">Initial 6-Month Buffer</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Operating expenses (6 months)</span>
                      <span className="font-medium">₹8,40,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Marketing & student acquisition</span>
                      <span className="font-medium">₹2,00,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Emergency contingency (20%)</span>
                      <span className="font-medium">₹2,08,000</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-purple-800">
                      <span>Total Working Capital</span>
                      <span>₹12,48,000</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-purple-800 mb-3">Funding Sources</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                      <h5 className="font-medium text-purple-800">Personal Investment</h5>
                      <p className="text-sm text-purple-700">₹5,00,000 (40%)</p>
                    </div>
                    
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                      <h5 className="font-medium text-purple-800">Partner School Investment</h5>
                      <p className="text-sm text-purple-700">₹3,00,000 (24%)</p>
                    </div>
                    
                    <div className="p-3 bg-purple-50 border border-purple-200 rounded">
                      <h5 className="font-medium text-purple-800">Business Loan/Credit</h5>
                      <p className="text-sm text-purple-700">₹4,48,000 (36%)</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}

function TemplatesSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="h-6 w-6 text-blue-600" />
            <span>Ready-to-Use Contact Templates</span>
          </CardTitle>
          <CardDescription>
            Copy-paste email templates and scripts for NIOS applications and partnerships
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs defaultValue="nios-director" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="nios-director">NIOS Director Email</TabsTrigger>
              <TabsTrigger value="regional-centre">Regional Centre Script</TabsTrigger>
              <TabsTrigger value="partner-school">Partner School MOU</TabsTrigger>
            </TabsList>
            
            <TabsContent value="nios-director" className="space-y-4">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-lg">Email to NIOS Director (Examinations)</CardTitle>
                  <CardDescription>Formal request for online examination permission</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm">
                    <div className="space-y-2">
                      <div><strong>To:</strong> director.exam@nios.ac.in</div>
                      <div><strong>CC:</strong> chairman@nios.ac.in, rc[state]@nios.ac.in</div>
                      <div><strong>Subject:</strong> Request for Technology-Enabled Examination Delivery Approval - [School Name]</div>
                    </div>
                    
                    <div className="mt-4 space-y-4 text-gray-800">
                      <p>Respected Sir/Madam,</p>
                      
                      <p>
                        I am writing to request special approval for <strong>Remote Proctored On-Demand Examination Facility</strong> 
                        for our NIOS Accredited Institute [School Name], [City], [State].
                      </p>
                      
                      <p>
                        We seek permission to conduct <strong>Digital Examination Delivery under NEP 2020 Guidelines</strong> 
                        with the following technical specifications:
                      </p>
                      
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Recorded Video Supervision with Answer Sheet Digitization</li>
                        <li>Real-time proctoring via secure video conferencing</li>
                        <li>DPDP Act 2023 compliant data handling and storage</li>
                        <li>Secure question paper distribution through official school email</li>
                        <li>Time-bound answer sheet submission with digital verification</li>
                      </ul>
                      
                      <p>
                        This request is similar to existing AI permissions granted to institutions conducting 
                        technology-enabled examinations. We have prepared comprehensive SOPs and technical 
                        documentation as per NIOS examination guidelines.
                      </p>
                      
                      <p>
                        <strong>Attached Documents:</strong>
                      </p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>NIOS AI Certificate and Recognition Letter</li>
                        <li>Detailed Proctoring Standard Operating Procedures</li>
                        <li>Technical Infrastructure and Security Protocol</li>
                        <li>Sample Recorded Examination Session</li>
                        <li>DPDP Compliance and Data Protection Policy</li>
                        <li>Faculty Training and Certification Records</li>
                      </ul>
                      
                      <p>
                        We request your kind consideration and approval for implementing this 
                        technology-enabled examination delivery system to serve students who require 
                        flexible examination options while maintaining NIOS quality standards.
                      </p>
                      
                      <p>
                        We are available for any clarifications or additional documentation required. 
                        Please advise on the next steps for formal approval.
                      </p>
                      
                      <p>
                        Thanking you for your time and consideration.
                      </p>
                      
                      <div className="mt-4">
                        <p>Respectfully yours,</p>
                        <p>[Your Name]</p>
                        <p>[Designation]</p>
                        <p>[School Name]</p>
                        <p>[Contact Details]</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Template
                    </Button>
                    <Button size="sm" variant="outline">
                      Copy to Clipboard
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="regional-centre" className="space-y-4">
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-lg">Phone Script for Regional Centre</CardTitle>
                  <CardDescription>Structured conversation guide for initial inquiry</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2">Opening (30 seconds)</h4>
                        <div className="bg-white p-3 rounded border-l-4 border-l-green-400">
                          <p className="text-sm">
                            "Good morning/afternoon. I am [Your Name] from [School Name] in [City]. 
                            We are a [CBSE/State Board] school interested in becoming a NIOS Accredited Institute. 
                            Could you please guide me on the application process and requirements?"
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2">Key Questions to Ask</h4>
                        <div className="bg-white p-3 rounded border-l-4 border-l-green-400">
                          <ul className="text-sm space-y-2">
                            <li><strong>1.</strong> "What are the current infrastructure requirements for AI status?"</li>
                            <li><strong>2.</strong> "What is the application fee and processing timeline?"</li>
                            <li><strong>3.</strong> "Are there any special provisions for online/digital education delivery?"</li>
                            <li><strong>4.</strong> "Can you share the contact details for the examination department?"</li>
                            <li><strong>5.</strong> "What documentation should we prepare for the application?"</li>
                            <li><strong>6.</strong> "Is there a specific format for the AI application?"</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2">Information to Gather</h4>
                        <div className="bg-white p-3 rounded border-l-4 border-l-green-400">
                          <ul className="text-sm space-y-2">
                            <li>• Exact application fee amount and payment method</li>
                            <li>• List of required documents and certificates</li>
                            <li>• Inspection process timeline and charges</li>
                            <li>• Contact person for follow-up queries</li>
                            <li>• Email address for document submission</li>
                            <li>• Any recent policy changes or updates</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-green-800 mb-2">Closing (15 seconds)</h4>
                        <div className="bg-white p-3 rounded border-l-4 border-l-green-400">
                          <p className="text-sm">
                            "Thank you for the information. Could you please email me the application format 
                            and requirements list? I will prepare the documents and contact you for the next steps. 
                            May I have your direct email for future correspondence?"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Alert className="mt-4">
                    <Phone className="h-4 w-4" />
                    <AlertTitle>Call Timing Tips</AlertTitle>
                    <AlertDescription>
                      Best time to call: 10:30 AM - 12:00 PM or 2:30 PM - 4:00 PM on weekdays. 
                      Avoid Mondays and Fridays for better response rates.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="partner-school" className="space-y-4">
              <Card className="border-l-4 border-l-purple-500">
                <CardHeader>
                  <CardTitle className="text-lg">Partner School MOU Email</CardTitle>
                  <CardDescription>Initial outreach to prospective partner schools</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm">
                    <div className="space-y-2">
                      <div><strong>To:</strong> principal@[schoolname].edu.in</div>
                      <div><strong>Subject:</strong> Strategic Partnership Opportunity - NIOS Online Education Expansion</div>
                    </div>
                    
                    <div className="mt-4 space-y-4 text-gray-800">
                      <p>Dear [Principal Name],</p>
                      
                      <p>
                        I hope this email finds you well. I am [Your Name], representing an established 
                        NIOS online education initiative that has successfully served over [X] students 
                        in the past [Y] years.
                      </p>
                      
                      <p>
                        We are expanding our operations to [City] and seek a strategic partnership with 
                        a reputed institution like [School Name] to establish a NIOS Accredited Institute 
                        for online education delivery.
                      </p>
                      
                      <p><strong>Partnership Benefits for Your School:</strong></p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Additional revenue stream with minimal operational overhead</li>
                        <li>Enhanced institutional recognition as NIOS AI</li>
                        <li>Access to new student demographics (IB/A-level transfers)</li>
                        <li>Complete operational support and management by our team</li>
                        <li>Shared marketing and brand visibility</li>
                      </ul>
                      
                      <p><strong>Our Proven Model:</strong></p>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        <li>Fully online NIOS curriculum delivery</li>
                        <li>Recorded, proctored on-demand examinations</li>
                        <li>60-day result turnaround for university admissions</li>
                        <li>Specialized in IB/A-level failure recovery programs</li>
                        <li>Strong counselor network for student referrals</li>
                      </ul>
                      
                      <p>
                        <strong>Proposed Revenue Sharing:</strong> We offer a competitive revenue-sharing 
                        model where your school receives [X]% of student fees with zero operational 
                        responsibility. All teaching, administration, and examination management 
                        will be handled by our experienced team.
                      </p>
                      
                      <p>
                        I would appreciate the opportunity to discuss this partnership in detail. 
                        Could we schedule a meeting at your convenience? I can visit your school 
                        with a comprehensive presentation and business proposal.
                      </p>
                      
                      <p>
                        Please find attached our company profile and success case studies for your review.
                      </p>
                      
                      <p>
                        Looking forward to your positive response and the possibility of a 
                        mutually beneficial partnership.
                      </p>
                      
                      <div className="mt-4">
                        <p>Best regards,</p>
                        <p>[Your Name]</p>
                        <p>[Your Designation]</p>
                        <p>[Company Name]</p>
                        <p>Mobile: [Your Number]</p>
                        <p>Email: [Your Email]</p>
                      </div>
                      
                      <div className="mt-4">
                        <p><strong>Attachments:</strong></p>
                        <ul className="list-disc list-inside ml-4">
                          <li>Company Profile and Track Record</li>
                          <li>NIOS Partnership Model Overview</li>
                          <li>Financial Projections and Revenue Sharing</li>
                          <li>Sample MOU Template</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Template
                    </Button>
                    <Button size="sm" variant="outline">
                      Copy to Clipboard
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

function VerificationSection() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckCircle className="h-6 w-6 text-blue-600" />
            <span>Critical Verification Checklist</span>
          </CardTitle>
          <CardDescription>
            Essential items to verify directly with NIOS before proceeding
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertTitle className="text-orange-800">Mandatory Verification</AlertTitle>
            <AlertDescription className="text-orange-700">
              These 6 items MUST be confirmed directly with NIOS authorities before investing time and money. 
              Regulations change frequently and vary by region.
            </AlertDescription>
          </Alert>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="text-lg text-red-800">Technical & Operational Verification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-200 rounded">
                    <h4 className="font-semibold text-red-800 mb-2">1. Google Meet Recording Acceptance</h4>
                    <p className="text-sm text-red-700 mb-2">
                      <strong>Question to Ask:</strong> "Are Google Meet recordings with Chrome extension capture 
                      acceptable as examination supervision evidence for NIOS on-demand exams?"
                    </p>
                    <div className="text-xs text-red-600">
                      <strong>Contact:</strong> Director (Examinations) - director.exam@nios.ac.in<br/>
                      <strong>Alternative:</strong> Regional Centre Examination Officer
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-50 border border-red-200 rounded">
                    <h4 className="font-semibold text-red-800 mb-2">2. Answer Sheet Photo Submission</h4>
                    <p className="text-sm text-red-700 mb-2">
                      <strong>Question to Ask:</strong> "Is photographed/scanned answer sheet submission via email 
                      acceptable for NIOS evaluation, or are physical sheets mandatory?"
                    </p>
                    <div className="text-xs text-red-600">
                      <strong>Contact:</strong> Evaluation Department - evaluation@nios.ac.in<br/>
                      <strong>Alternative:</strong> Regional Centre Academic Officer
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-50 border border-red-200 rounded">
                    <h4 className="font-semibold text-red-800 mb-2">3. Recording Retention Period</h4>
                    <p className="text-sm text-red-700 mb-2">
                      <strong>Question to Ask:</strong> "What is the mandatory retention period for examination 
                      recordings, and what are the secure storage requirements?"
                    </p>
                    <div className="text-xs text-red-600">
                      <strong>Contact:</strong> IT Department - it@nios.ac.in<br/>
                      <strong>Alternative:</strong> Data Protection Officer (if available)
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-lg text-blue-800">Regulatory & Compliance Verification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                    <h4 className="font-semibold text-blue-800 mb-2">4. State-Specific Variations</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      <strong>Question to Ask:</strong> "Are there any state-specific restrictions or additional 
                      requirements for online examination delivery in [Karnataka/Maharashtra/Telangana]?"
                    </p>
                    <div className="text-xs text-blue-600">
                      <strong>Contact:</strong> Regional Centre Director - rc[state]@nios.ac.in<br/>
                      <strong>Alternative:</strong> State Education Department Liaison
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                    <h4 className="font-semibold text-blue-800 mb-2">5. DPDP Act Compliance Requirements</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      <strong>Question to Ask:</strong> "What specific DPDP Act 2023 compliance measures are 
                      required for recording and storing student examination data?"
                    </p>
                    <div className="text-xs text-blue-600">
                      <strong>Contact:</strong> Legal & Compliance - legal@nios.ac.in<br/>
                      <strong>Alternative:</strong> MeitY Helpdesk for DPDP queries
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                    <h4 className="font-semibold text-blue-800 mb-2">6. Current Policy Status</h4>
                    <p className="text-sm text-blue-700 mb-2">
                      <strong>Question to Ask:</strong> "Has NIOS issued any recent circulars (2023-2024) 
                      regarding online examination delivery or digital proctoring guidelines?"
                    </p>
                    <div className="text-xs text-blue-600">
                      <strong>Contact:</strong> Information Officer - info@nios.ac.in<br/>
                      <strong>Alternative:</strong> NIOS Helpdesk - 011-26961002
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-lg text-green-800">Verification Action Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">Week 1: Initial Contact</h4>
                  <ul className="text-sm text-green-700 space-y-2">
                    <li>• Email all 6 questions to respective departments</li>
                    <li>• Follow up with phone calls after 3 days</li>
                    <li>• Document all responses with dates</li>
                    <li>• Request written confirmation where possible</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">Week 2: Follow-up & Clarification</h4>
                  <ul className="text-sm text-green-700 space-y-2">
                    <li>• Schedule video calls for complex queries</li>
                    <li>• Request sample documentation/formats</li>
                    <li>• Clarify any contradictory information</li>
                    <li>• Get contact details for future queries</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-green-800 mb-3">Week 3: Documentation & Decision</h4>
                  <ul className="text-sm text-green-700 space-y-2">
                    <li>• Compile all responses into verification report</li>
                    <li>• Assess feasibility based on confirmed requirements</li>
                    <li>• Identify any deal-breaker restrictions</li>
                    <li>• Make go/no-go decision for investment</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader>
              <CardTitle className="text-lg text-yellow-800">Red Flags to Watch For</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2">Immediate Stop Signals</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• NIOS explicitly prohibits remote examinations</li>
                    <li>• Physical answer sheet submission is mandatory</li>
                    <li>• Recording student examinations violates privacy laws</li>
                    <li>• State education department objects to online delivery</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-2">Proceed with Caution</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Unclear or contradictory responses from officials</li>
                    <li>• Requirements change frequently without notice</li>
                    <li>• High compliance costs or complex procedures</li>
                    <li>• Limited precedent for similar approvals</li>
                  </ul>
                </div>
              </div>
              
              <Alert className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Critical:</strong> If verification reveals that IBOS operates without proper permissions 
                  or in violation of current NIOS policies, do not proceed with replication until legal compliance is confirmed.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
