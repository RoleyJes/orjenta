"use client";

import { useForm } from "react-hook-form";
import Modal from "@/components/Modal";
import InputField from "@/components/InputField";
import TextareaField from "@/components/TextareaField";
import { ButtonLink } from "@/components/ButtonLink";
import { clientFormSchema, type ClientFormData } from "../validations";
import { zodResolver } from "@/lib/zodResolver";
import { useAddNewClient } from "../hooks/useAddNewClient";
import { useAuthUser } from "@/components/providers/authProvider";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { useUpdateClient } from "../hooks/useUpdateClient";
import SelectField from "@/components/SelectField";
import { Client, ClientStatus } from "@/types/clients";

interface AddOrUpdateClientModalProps {
  onClose: () => void;
  isOpen?: boolean;
  client?: Client;
}

const statusOptions = [
  { label: "Lead", value: "lead" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export default function AddOrUpdateClientModal({
  onClose,
  isOpen = true,
  client,
}: AddOrUpdateClientModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      name: client?.name ?? "",
      company: client?.company ?? "",
      email: client?.email ?? "",
      phone: client?.phone ?? "",
      industry: client?.industry ?? "",
      notes: client?.notes ?? "",
      status: (client?.status as ClientStatus) ?? "lead",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    reset({
      name: client?.name ?? "",
      company: client?.company ?? "",
      email: client?.email ?? "",
      phone: client?.phone ?? "",
      industry: client?.industry ?? "",
      notes: client?.notes ?? "",
      status: (client?.status as ClientStatus) ?? "lead",
    });
  }, [client, reset]);

  const { addClient, isPending: isAdding } = useAddNewClient();
  const { editClient, isPending: isUpdating } = useUpdateClient();
  const { user } = useAuthUser();

  const onSubmit = (data: ClientFormData) => {
    if (client) {
      editClient(
        {
          clientId: client.id as string,
          data,
        },
        {
          onSuccess: () => {
            reset();
            onClose();
            toast.success("Client updated successfully");
          },
          onError: (error) => {
            toast.error(error.message);
          },
        },
      );

      return;
    }

    if (user) {
      addClient(
        { ...data, owner_id: user.id },
        {
          onSuccess: () => {
            reset();
            onClose();
            toast.success("Client added successfully");
          },
          onError: (error) => {
            toast.error(error.message);
          },
        },
      );
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={client ? "Edit Client" : "New Client"}
      description={
        client
          ? "Update the details of this client."
          : "Add the details below to get started."
      }
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputField
          label="Client name"
          required
          disabled={isAdding || isUpdating}
          placeholder="e.g. Olivia Martin"
          error={errors.name?.message}
          {...register("name")}
        />

        <InputField
          label="Company name"
          disabled={isAdding || isUpdating}
          placeholder="e.g. Northstar Studio"
          error={errors.company?.message}
          {...register("company")}
        />

        <div
          className={`grid grid-cols-1 items-center gap-4 ${client ? "md:grid-cols-2" : ""}`}
        >
          <InputField
            label="Email address"
            required
            type="email"
            disabled={isAdding || isUpdating}
            placeholder="name@company.com"
            error={errors.email?.message}
            {...register("email")}
          />
          {/* Status */}
          {client && (
            <SelectField
              label="Status"
              options={statusOptions}
              disabled={isAdding || isUpdating}
              error={errors.status?.message}
              {...register("status")}
            />
          )}
        </div>

        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2">
          <InputField
            label="Industry"
            type="text"
            disabled={isAdding || isUpdating}
            placeholder="e.g. Technology"
            error={errors.industry?.message}
            {...register("industry")}
          />

          <InputField
            label="Phone number"
            type="tel"
            disabled={isAdding || isUpdating}
            placeholder="+1 (555) 000-0000"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>

        <TextareaField
          label="Notes"
          disabled={isAdding || isUpdating}
          placeholder="Add any helpful context about this client..."
          rows={3}
          error={errors.notes?.message}
          {...register("notes")}
        />

        <div className="flex items-center justify-end gap-3 pt-3">
          <ButtonLink
            variant="secondary"
            type="button"
            onClick={handleClose}
            disabled={isAdding || isUpdating}
            className="h-9 px-4 text-sm font-medium"
          >
            Cancel
          </ButtonLink>
          <ButtonLink
            variant="primary"
            type="submit"
            disabled={isAdding || isUpdating}
            className="h-9 px-4 text-sm font-medium"
          >
            {isAdding || isUpdating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : client ? (
              "Save Changes"
            ) : (
              "Create Client"
            )}
          </ButtonLink>
        </div>
      </form>
    </Modal>
  );
}
