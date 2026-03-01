import { useState } from "react";
import { Check, X, AlertCircle, Clock, Send, CheckCircle2, XCircle, Mail, MessageSquare } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";

interface PublishWorkflowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  examData: {
    id: number;
    name: string;
    class: string;
    section: string;
    totalStudents: number;
    marksEntered: number;
  };
  onPublish: () => void;
}

export function PublishWorkflow({ open, onOpenChange, examData, onPublish }: PublishWorkflowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [publishType, setPublishType] = useState<"immediate" | "scheduled">("immediate");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    app: true
  });
  const [customMessage, setCustomMessage] = useState("");

  // Validation checks
  const validationChecks = [
    {
      id: 1,
      label: "All students have marks entered",
      status: examData.marksEntered === examData.totalStudents,
      message: `${examData.marksEntered}/${examData.totalStudents} students`
    },
    {
      id: 2,
      label: "Marks within valid range (0-100)",
      status: true,
      message: "All marks are valid"
    },
    {
      id: 3,
      label: "No duplicate entries",
      status: true,
      message: "No duplicates found"
    },
    {
      id: 4,
      label: "Grades calculated correctly",
      status: true,
      message: "All grades verified"
    },
    {
      id: 5,
      label: "Rankings assigned",
      status: true,
      message: "Rankings generated"
    }
  ];

  const allChecksPassed = validationChecks.every(check => check.status);

  const handlePublish = () => {
    if (!allChecksPassed) {
      toast.error("Please resolve all validation errors before publishing");
      return;
    }

    if (publishType === "scheduled" && (!scheduleDate || !scheduleTime)) {
      toast.error("Please select schedule date and time");
      return;
    }

    if (publishType === "scheduled") {
      toast.success(`Result scheduled for ${scheduleDate} at ${scheduleTime}`);
    } else {
      toast.success("Result published successfully!");
    }

    onPublish();
    onOpenChange(false);
    setCurrentStep(1);
  };

  const steps = [
    { number: 1, label: "Validate", icon: CheckCircle2 },
    { number: 2, label: "Preview", icon: XCircle },
    { number: 3, label: "Notifications", icon: Send },
    { number: 4, label: "Publish", icon: Check }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl" aria-describedby="publish-description">
        <DialogHeader>
          <DialogTitle>Publish Result - {examData.name}</DialogTitle>
          <DialogDescription id="publish-description">
            Complete the checklist to publish results for {examData.class} - {examData.section}
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep > step.number ? "bg-success text-white" :
                  currentStep === step.number ? "bg-primary text-white" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {currentStep > step.number ? <Check className="h-5 w-5" /> : step.number}
                </div>
                <div className={`text-xs mt-2 font-medium ${
                  currentStep === step.number ? "text-primary" : "text-muted-foreground"
                }`}>
                  {step.label}
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 ${
                  currentStep > step.number ? "bg-success" : "bg-muted"
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[300px]">
          {/* Step 1: Validation */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Pre-Publish Validation
                </h3>
                <div className="space-y-3">
                  {validationChecks.map((check) => (
                    <div key={check.id} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                      <div className="mt-0.5">
                        {check.status ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{check.label}</div>
                        <div className={`text-sm ${check.status ? "text-muted-foreground" : "text-destructive"}`}>
                          {check.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {!allChecksPassed && (
                <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                    <div>
                      <div className="font-semibold text-destructive">Validation Failed</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Please resolve the above issues before proceeding to publish.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {allChecksPassed && (
                <div className="bg-success/10 border border-success/20 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                    <div>
                      <div className="font-semibold text-success">All Checks Passed!</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        Result is ready to be published. Click Next to preview.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Preview */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Result Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Exam Name</div>
                    <div className="font-medium">{examData.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Class & Section</div>
                    <div className="font-medium">{examData.class} - {examData.section}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Total Students</div>
                    <div className="font-medium">{examData.totalStudents}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Marks Entered</div>
                    <div className="font-medium">{examData.marksEntered}</div>
                  </div>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Statistics Preview</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">85.5%</div>
                    <div className="text-sm text-muted-foreground">Class Average</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">95%</div>
                    <div className="text-sm text-muted-foreground">Pass Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">97.5%</div>
                    <div className="text-sm text-muted-foreground">Highest %</div>
                  </div>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Top 3 Students</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-background rounded">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-500">1st</Badge>
                      <span className="font-medium">Aarav Sharma</span>
                    </div>
                    <span className="text-primary font-semibold">97.5%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-background rounded">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-gray-400">2nd</Badge>
                      <span className="font-medium">Diya Patel</span>
                    </div>
                    <span className="text-primary font-semibold">97.0%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-background rounded">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-orange-600">3rd</Badge>
                      <span className="font-medium">Rohan Kumar</span>
                    </div>
                    <span className="text-primary font-semibold">96.0%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Notifications */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Notification Channels</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-accent">
                    <Checkbox
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked as boolean })}
                    />
                    <div className="flex items-center gap-2 flex-1">
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">Email Notification</div>
                        <div className="text-sm text-muted-foreground">Send email to parents ({examData.totalStudents} recipients)</div>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-accent">
                    <Checkbox
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked as boolean })}
                    />
                    <div className="flex items-center gap-2 flex-1">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">SMS Notification</div>
                        <div className="text-sm text-muted-foreground">Send SMS to parents ({examData.totalStudents} messages)</div>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-accent">
                    <Checkbox
                      checked={notifications.app}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, app: checked as boolean })}
                    />
                    <div className="flex items-center gap-2 flex-1">
                      <Send className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">App Notification</div>
                        <div className="text-sm text-muted-foreground">Push notification to parent app</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Custom Message (Optional)</h3>
                <Textarea
                  placeholder="Add a custom message for parents (e.g., instructions, next steps, etc.)"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 p-4 rounded-lg">
                <div className="text-sm text-muted-foreground">
                  <strong>Default Message:</strong> "Dear Parent, The results for {examData.name} have been published. Please login to view your ward's performance. - School Ecosystem"
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Publish */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3">Publish Options</h3>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-accent">
                    <input
                      type="radio"
                      name="publishType"
                      checked={publishType === "immediate"}
                      onChange={() => setPublishType("immediate")}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-medium">Publish Immediately</div>
                      <div className="text-sm text-muted-foreground">Results will be visible to students and parents right away</div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-3 bg-background rounded-lg cursor-pointer hover:bg-accent">
                    <input
                      type="radio"
                      name="publishType"
                      checked={publishType === "scheduled"}
                      onChange={() => setPublishType("scheduled")}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="font-medium">Schedule for Later</div>
                      <div className="text-sm text-muted-foreground">Choose a specific date and time to publish</div>
                      
                      {publishType === "scheduled" && (
                        <div className="grid grid-cols-2 gap-3 mt-3">
                          <div>
                            <Label className="text-xs">Date</Label>
                            <Input
                              type="date"
                              value={scheduleDate}
                              onChange={(e) => setScheduleDate(e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Time</Label>
                            <Input
                              type="time"
                              value={scheduleTime}
                              onChange={(e) => setScheduleTime(e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-yellow-900 dark:text-yellow-100">Important Notice</div>
                    <ul className="text-sm text-yellow-800 dark:text-yellow-200 mt-2 space-y-1">
                      <li>• Once published, results will be visible to students and parents</li>
                      <li>• Selected notifications will be sent automatically</li>
                      <li>• You can still edit marks until the result is locked</li>
                      <li>• Changes after publishing will notify students automatically</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex justify-between">
          <div>
            {currentStep > 1 && (
              <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
                Previous
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => {
              onOpenChange(false);
              setCurrentStep(1);
            }}>
              Cancel
            </Button>
            {currentStep < 4 ? (
              <Button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={currentStep === 1 && !allChecksPassed}
              >
                Next
              </Button>
            ) : (
              <Button onClick={handlePublish}>
                {publishType === "scheduled" ? (
                  <>
                    <Clock className="h-4 w-4 mr-2" />
                    Schedule Publish
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Publish Now
                  </>
                )}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
