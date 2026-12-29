import java.util.ArrayList;
import java.util.Scanner;

/**
 * ToDoListApp.java — Console version (Java backend / CLI)
 * Uses Task.java from the same folder.
 *
 * Compile & run:
 *   javac Task.java ToDoListApp.java
 *   java ToDoListApp
 */
public class ToDoListApp {
    public static void main(String[] args) {
        ArrayList<Task> tasks = new ArrayList<>();
        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println("\n===== TO-DO LIST APPLICATION =====");
            System.out.println("1. Add Task");
            System.out.println("2. View Tasks");
            System.out.println("3. Mark Task as Completed");
            System.out.println("4. Delete Task");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {
                case 1:
                    System.out.print("Enter task description: ");
                    String desc = sc.nextLine();
                    tasks.add(new Task(desc));
                    System.out.println("Task added successfully!");
                    break;

                case 2:
                    if (tasks.isEmpty()) {
                        System.out.println("No tasks available.");
                    } else {
                        System.out.println("\nYour Tasks:");
                        for (int i = 0; i < tasks.size(); i++) {
                            Task t = tasks.get(i);
                            String status = t.isCompleted() ? "Completed" : "Pending";
                            System.out.println((i + 1) + ". " + t.getDescription() + " [" + status + "]");
                        }
                    }
                    break;

                case 3:
                    System.out.print("Enter task number to complete: ");
                    int completeIndex = sc.nextInt();
                    if (completeIndex >= 1 && completeIndex <= tasks.size()) {
                        tasks.get(completeIndex - 1).markCompleted();
                        System.out.println("Task marked as completed!");
                    } else {
                        System.out.println("Invalid task number.");
                    }
                    break;

                case 4:
                    System.out.print("Enter task number to delete: ");
                    int deleteIndex = sc.nextInt();
                    if (deleteIndex >= 1 && deleteIndex <= tasks.size()) {
                        tasks.remove(deleteIndex - 1);
                        System.out.println("Task deleted successfully!");
                    } else {
                        System.out.println("Invalid task number.");
                    }
                    break;

                case 5:
                    System.out.println("Exiting application...");
                    break;

                default:
                    System.out.println("Invalid choice. Try again.");
            }
        } while (choice != 5);

        sc.close();
    }
}
