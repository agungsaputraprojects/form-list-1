"use client";

import { useState } from "react";
import { UserList } from "@/components/lists/user-list";
import { FormDialog } from "@/components/forms/form-dialog";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { User, UserFormData } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserForm } from "@/components/forms/user-form";

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    status: "active",
    createdAt: new Date("2024-01-15"),
    department: "Engineering",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "moderator",
    status: "active",
    createdAt: new Date("2024-02-20"),
    department: "Marketing",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "user",
    status: "pending",
    createdAt: new Date("2024-03-10"),
    department: "Sales",
  },
  {
    id: "4",
    name: "Alice Brown",
    email: "alice.brown@example.com",
    role: "user",
    status: "inactive",
    createdAt: new Date("2024-01-05"),
    department: "HR",
  },
];

export default function HomePage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | undefined>();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleAddUser = () => {
    setSelectedUser(undefined);
    setIsDialogOpen(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const handleDeleteUser = (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleFormSubmit = async (data: UserFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (selectedUser) {
      // Update existing user
      setUsers(
        users.map((user) =>
          user.id === selectedUser.id ? { ...user, ...data } : user
        )
      );
    } else {
      // Add new user
      const newUser: User = {
        id: Date.now().toString(),
        ...data,
        createdAt: new Date(),
      };
      setUsers([...users, newUser]);
    }
  };

  const handleStandaloneFormSubmit = async (data: UserFormData) => {
    await handleFormSubmit(data);
    setIsFormVisible(false);
    setSelectedUser(undefined);
  };

  const handleShowStandaloneForm = () => {
    setSelectedUser(undefined);
    setIsFormVisible(true);
  };

  const handleEditInStandaloneForm = (user: User) => {
    setSelectedUser(user);
    setIsFormVisible(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="User Management System"
        description="Modern form and list management with Shadcn UI"
      />

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="form">Form View</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-6">
            <UserList
              users={users}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
              onAdd={handleAddUser}
            />

            {/* Dialog Form */}
            <FormDialog
              open={isDialogOpen}
              onOpenChange={setIsDialogOpen}
              user={selectedUser}
              onSubmit={handleFormSubmit}
            />
          </TabsContent>

          <TabsContent value="form" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  {isFormVisible
                    ? selectedUser
                      ? "Edit User"
                      : "Create New User"
                    : "User Form"}
                </h2>
                <p className="text-muted-foreground">
                  {isFormVisible
                    ? selectedUser
                      ? "Update user information"
                      : "Add a new user to the system"
                    : "Choose an action to get started"}
                </p>
              </div>

              {!isFormVisible && (
                <div className="flex gap-2">
                  <Button onClick={handleShowStandaloneForm}>
                    Create New User
                  </Button>
                </div>
              )}
            </div>

            {isFormVisible ? (
              <UserForm
                user={selectedUser}
                onSubmit={handleStandaloneFormSubmit}
                onCancel={() => {
                  setIsFormVisible(false);
                  setSelectedUser(undefined);
                }}
              />
            ) : (
              <div className="grid gap-4">
                <div className="text-center py-12">
                  <h3 className="text-lg font-semibold mb-2">
                    Welcome to Form View
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Create new users or edit existing ones using the standalone
                    form
                  </p>
                  <div className="flex justify-center gap-3">
                    <Button onClick={handleShowStandaloneForm}>
                      Create New User
                    </Button>
                  </div>
                </div>

                {/* Recent Users Quick Edit */}
                <div className="bg-muted/20 rounded-lg p-6">
                  <h4 className="font-semibold mb-4">
                    Quick Edit Recent Users
                  </h4>
                  <div className="grid gap-2">
                    {users.slice(0, 3).map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3 bg-background rounded border hover:shadow-sm transition-shadow"
                      >
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditInStandaloneForm(user)}
                        >
                          Edit
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
