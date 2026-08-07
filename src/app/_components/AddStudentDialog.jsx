import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const AddStudentDialog = (props) => {
  const supabase= supabaseClient();
  const selectClass = props.selectClass;

  const addStudent = async () => {
    await supabase.from("students").insert({
      firstname: "otgoo",
      phoneNumber: "99999999",
      age: "19",
      classId: selectClass.id,

    })
  }

  return (
    <Dialog open={props}> 
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <input/>
      <input/>
      <input/>
      <input/>
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}
  
 
    