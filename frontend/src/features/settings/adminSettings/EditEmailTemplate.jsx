import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";
import Editor from "../../../components/majorComponent/Editor";
import Button from "../../../components/ui/Button";
import { getEmailTemplateByType } from "../../../helpers/getEmailType";
import axiosInstance from "../../../utils/axiosInstance";
import ModalContainer from "../../../components/ui/ModalContainer";
import { toast } from "react-toastify";

const EditEmailTemplate = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [importTarget, setImportTarget] = useState(null);
  const [importHtml, setImportHtml] = useState("");

  const emailType = searchParams.get("type");
  const branchId = searchParams.get("branch");
  const emailTemplate = getEmailTemplateByType(emailType) || "";

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
    watch,
    setValue,
  } = useForm({
    defaultValues: {
      header: "",
      footer: "",
    },
  });

  const openImportModal = (target) => {
    setImportTarget(target);
    setImportHtml(watch(target) || "");
    setIsImportOpen(true);
  };

  const handleImportSave = () => {
    if (!importTarget) return;
    setValue(importTarget, importHtml, { shouldDirty: true });
    setIsImportOpen(false);
  };

  const fetchEmailTemplate = async () => {
    if (!emailType || !branchId) {
      console.error("Missing type or branch parameters");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axiosInstance.get(
        `/admin-settings/email-template/get?type=${emailType}&branch=${branchId}`
      );

      if (data.success) {
        reset({
          header: data.template.header || "",
          footer: data.template.footer || "",
        });
      }
    } catch (error) {
      console.error("Error fetching email template:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save/Update template
  const onSubmit = async (formData) => {
    if (!emailType || !branchId) return;

    try {
      setIsSubmitting(true);
      const payload = {
        type: emailType,
        branch: branchId,
        header: formData.header || "",
        footer: formData.footer || "",
      };
      console.log(payload);

      const { data } = await axiosInstance.post(
        `/admin-settings/email-template`,
        payload
      );
      if (data.success) {
        toast.success(data.message);
      }
    } catch (error) {
      console.error("Error saving email template:", error);
      toast.error("Error saving email template. Please try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchEmailTemplate();
  }, [emailType, branchId]);

  if (loading) {
    return (
      <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white min-h-[400px] items-center justify-center">
        <div>Loading template...</div>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-[35px] rounded-[20px] border-1 border-border-color p-[10px] bg-white">
      <h1 className="text-2xl font-semibold">Edit {emailTemplate} Template</h1>

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          className="bg-primary text-white px-4 py-2 text-xs rounded-lg"
          onClick={() => openImportModal("header")}
        >
          Import HTML to Header
        </Button>
        <Button
          type="button"
          className="bg-primary text-white px-4 py-2 text-xs rounded-lg"
          onClick={() => openImportModal("footer")}
        >
          Import HTML to Footer
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col gap-5">
          <Editor title="Email Header" id="header" control={control} />

          <Editor title="Email Footer" id="footer" control={control} />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6">
          <Button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="bg-primary text-white hover:bg-primary/90 px-8 py-3 text-sm font-medium rounded-lg"
          >
            {isSubmitting ? "Saving..." : "Save Template"}
          </Button>

          <Button
            type="button"
            onClick={() => navigate(-1)}
            variant="outline"
            className="px-8 py-3 text-sm font-medium rounded-lg border-border-color hover:bg-gray-50"
          >
            Cancel
          </Button>
        </div>
      </form>

      {isImportOpen && (
        <ModalContainer className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-lg">
            <h2 className="text-lg font-semibold mb-2">
              Import HTML to {importTarget === "header" ? "Header" : "Footer"}
            </h2>
            <p className="text-xs text-gray-500 mb-3">
              Paste full HTML here. It will replace the current content of the{" "}
              {importTarget}.
            </p>
            <textarea
              className="w-full h-64 border border-border-color rounded-xl p-3 text-sm font-mono outline-none focus:ring-1 focus:ring-primary"
              value={importHtml}
              onChange={(e) => setImportHtml(e.target.value)}
              placeholder="<div>...your HTML...</div>"
            />
            <div className="flex justify-end gap-3 mt-4">
              <Button
                type="button"
                className="border border-border-color bg-white px-4 py-2 text-sm rounded-lg"
                onClick={() => setIsImportOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="bg-primary text-white px-4 py-2 text-sm rounded-lg"
                onClick={handleImportSave}
              >
                Save HTML
              </Button>
            </div>
          </div>
        </ModalContainer>
      )}
    </div>
  );
};

export default EditEmailTemplate;
