import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Header from "../../components/Header";

export default function Inscription() {
    return (
        <>
            <Header />
            <div className="h-screen flex items-center container mx-auto  md:w-150  px-4 py-5 ">
                <form
                    action=""
                    className=" gap-4 h-90 py-5 px-4 card bg-base-100 w-96 shadow-lg"
                >
                    <h1 className="text-2xl font-bold">Inscription</h1>
                    <TextField
                        id="outlined-basic"
                        label="Nom:"
                        variant="outlined"
                        size="small"
                    />
                    <TextField
                        id="outlined-basic"
                        label="Prénom:"
                        variant="outlined"
                        size="small"
                    />
                    <TextField
                        id="outlined-basic"
                        label="Email:"
                        variant="outlined"
                        size="small"
                    />
                    <TextField
                        id="outlined-basic"
                        label="Mot de passe:"
                        variant="outlined"
                        type="password"
                        size="small"
                    />
                    <div>
                        <Button variant="contained">Contained</Button>
                    </div>
                </form>
            </div>
        </>
    );
}
