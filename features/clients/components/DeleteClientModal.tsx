"use client";

import { ButtonLink } from "@/components/ButtonLink";
import Modal from "@/components/Modal";
import { Loader2, Trash } from "lucide-react";
import { useDeleteClient } from "../hooks/useDeleteClient";
import { Client } from "@/types/clients";
import toast from "react-hot-toast";

type DeleteClientModalProps = {
  isDeleteOpen: boolean;
  handleDeleteClose: () => void;
  client: Client;
};

function DeleteClientModal({
  isDeleteOpen,
  handleDeleteClose,
  client,
}: DeleteClientModalProps) {
  const { deleteClient, isPending } = useDeleteClient();

  function handleDeleteClient(id: string) {
    deleteClient(id, {
      onSuccess() {
        toast.success("Client deleted successfully");
        handleDeleteClose();
      },
      onError() {
        toast.error("Failed to delete client");
      },
    });
  }

  return (
    <Modal
      showCloseButton={false}
      isOpen={isDeleteOpen}
      onClose={handleDeleteClose}
      title={
        <div className="space-y-2">
          <div className="bg-danger-background flex size-10 items-center justify-center rounded-full">
            <Trash className="text-danger size-5" />
          </div>
          {client ? (
            <h2 className="text-lg font-bold">{`Delete ${client.company || client.name}?`}</h2>
          ) : (
            <h2 className="text-lg font-bold">Delete this client?</h2>
          )}
        </div>
      }
      description="This will permanently remove the client and their contact details. Associated projects will not be deleted."
      maxWidth="sm"
    >
      <div className="flex items-center justify-end gap-3 pt-3">
        <ButtonLink
          variant="secondary"
          type="button"
          onClick={handleDeleteClose}
          disabled={isPending}
          className="h-9 px-4 text-sm font-medium"
        >
          Cancel
        </ButtonLink>
        <ButtonLink
          variant="danger"
          type="submit"
          disabled={isPending}
          onClick={() => handleDeleteClient(client?.id)}
          className="h-9 px-4 text-sm font-medium"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            "Delete Client"
          )}
        </ButtonLink>
      </div>
    </Modal>
  );
}

export default DeleteClientModal;
