import React from "react";
import { render } from "@testing-library/react";
import { ProjectInfoLinks } from "./ProjectInfoLinks";
import { IUrl } from "@/app/_models/user";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

describe("ProjectInfoLinks component", () => {
  const mockUrlList: IUrl[] = [
    { name: "GitHub", url: "https://github.com", icon: faGithub },
  ];

  //   test("renders without crashing", () => {
  //     const { getByText } = render(<ProjectInfoLinks urlList={mockUrlList} projectTitle="Project one" />);
  //     expect(getByText("GitHub")).toBeInTheDocument();
  //   });

  test("renders the correct number of links", () => {
    const { container } = render(<ProjectInfoLinks urlList={mockUrlList} projectTitle="Project one" />);
    const listItems = container.querySelectorAll("li");
    expect(listItems.length).toBe(mockUrlList.length);
  });
});
