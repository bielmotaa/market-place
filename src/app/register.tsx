import {View, Text} from "react-native";
import { RegisterViewUI } from "../view-models/register/register-view-ui";
import { RegisterViewModelUse } from "../view-models/register/register-view-model-use";

export default function Register() {
    const props = RegisterViewModelUse();
    return (
        <RegisterViewUI {...props} />
    )
}   