import type { TPersonGender } from "./person-names";

/** Color of the wall behind the people, under each photo while it is not drawn. */
export const FACE_BACKDROP_COLOR = "#BFB7AB";

/**
 * Portraits of fictitious people, generated for the app, split by gender.
 */
export const FACE_PHOTOS: Record<TPersonGender, number[]> = {
    female: [
        require("../../../assets/faces/female-01.jpg"),
        require("../../../assets/faces/female-02.jpg"),
        require("../../../assets/faces/female-03.jpg"),
        require("../../../assets/faces/female-04.jpg"),
        require("../../../assets/faces/female-05.jpg"),
        require("../../../assets/faces/female-06.jpg"),
        require("../../../assets/faces/female-07.jpg"),
        require("../../../assets/faces/female-08.jpg"),
        require("../../../assets/faces/female-09.jpg"),
        require("../../../assets/faces/female-10.jpg"),
        require("../../../assets/faces/female-11.jpg"),
        require("../../../assets/faces/female-12.jpg"),
        require("../../../assets/faces/female-13.jpg"),
        require("../../../assets/faces/female-14.jpg"),
        require("../../../assets/faces/female-15.jpg"),
        require("../../../assets/faces/female-16.jpg"),
        require("../../../assets/faces/female-17.jpg"),
        require("../../../assets/faces/female-18.jpg"),
        require("../../../assets/faces/female-19.jpg"),
        require("../../../assets/faces/female-20.jpg"),
        require("../../../assets/faces/female-21.jpg"),
        require("../../../assets/faces/female-22.jpg"),
        require("../../../assets/faces/female-23.jpg"),
        require("../../../assets/faces/female-24.jpg"),
    ],
    male: [
        require("../../../assets/faces/male-01.jpg"),
        require("../../../assets/faces/male-02.jpg"),
        require("../../../assets/faces/male-03.jpg"),
        require("../../../assets/faces/male-04.jpg"),
        require("../../../assets/faces/male-05.jpg"),
        require("../../../assets/faces/male-06.jpg"),
        require("../../../assets/faces/male-07.jpg"),
        require("../../../assets/faces/male-08.jpg"),
        require("../../../assets/faces/male-09.jpg"),
        require("../../../assets/faces/male-10.jpg"),
        require("../../../assets/faces/male-11.jpg"),
        require("../../../assets/faces/male-12.jpg"),
        require("../../../assets/faces/male-13.jpg"),
        require("../../../assets/faces/male-14.jpg"),
        require("../../../assets/faces/male-15.jpg"),
        require("../../../assets/faces/male-16.jpg"),
        require("../../../assets/faces/male-17.jpg"),
        require("../../../assets/faces/male-18.jpg"),
        require("../../../assets/faces/male-19.jpg"),
        require("../../../assets/faces/male-20.jpg"),
        require("../../../assets/faces/male-21.jpg"),
        require("../../../assets/faces/male-22.jpg"),
        require("../../../assets/faces/male-23.jpg"),
        require("../../../assets/faces/male-24.jpg"),
    ],
};
