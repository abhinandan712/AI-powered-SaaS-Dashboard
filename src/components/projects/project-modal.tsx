"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Project } from "@/types";
import { AVAILABLE_MODELS } from "@/constants/navigation";
import { projectSchema, type ProjectFormValues } from "@/lib/validations";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  initialProject?: Project | null;
  onSave: (values: ProjectFormValues) => void;
}

export function ProjectModal({
  open,
  onClose,
  initialProject,
  onSave,
}: ProjectModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      status: "Active",
      priority: "Medium",
      model: AVAILABLE_MODELS[0],
      owner: "",
    },
  });

  useEffect(() => {
    if (open) {
      if (initialProject) {
        reset({
          name: initialProject.name,
          description: initialProject.description,
          status: initialProject.status,
          priority: initialProject.priority,
          model: initialProject.model,
          owner: initialProject.owner,
        });
      } else {
        reset({
          name: "",
          description: "",
          status: "Active",
          priority: "Medium",
          model: AVAILABLE_MODELS[0],
          owner: "",
        });
      }
    }
  }, [open, initialProject, reset]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialProject ? "Edit Project" : "Create New Project"}
      description={
        initialProject
          ? "Update your project configuration and status."
          : "Add a new AI initiative to your workspace."
      }
    >
      <form
        onSubmit={handleSubmit((values) => onSave(values))}
        className="space-y-4"
        noValidate
      >
        <div>
          <Label htmlFor="prj-name">Project Name</Label>
          <Input
            id="prj-name"
            placeholder="e.g., Customer Churn Predictor"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="prj-desc">Description</Label>
          <Textarea
            id="prj-desc"
            placeholder="Briefly describe what this AI project accomplishes..."
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-500">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="prj-status">Status</Label>
            <Select id="prj-status" {...register("status")}>
              <option value="Active">Active</option>
              <option value="In Review">In Review</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </Select>
          </div>

          <div>
            <Label htmlFor="prj-priority">Priority</Label>
            <Select id="prj-priority" {...register("priority")}>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="prj-model">AI Model</Label>
            <Select id="prj-model" {...register("model")}>
              {AVAILABLE_MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="prj-owner">Owner</Label>
            <Input
              id="prj-owner"
              placeholder="Project owner name"
              {...register("owner")}
            />
            {errors.owner && (
              <p className="mt-1 text-xs text-rose-500">
                {errors.owner.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--border)]">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {initialProject ? "Save changes" : "Create project"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
