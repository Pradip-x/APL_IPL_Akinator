import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AnswerButtons } from "@/components/AnswerButtons";

describe("AnswerButtons", () => {
  it("emits the selected answer", async () => {
    const user = userEvent.setup();
    const onAnswer = vi.fn();

    render(<AnswerButtons onAnswer={onAnswer} />);

    await user.click(screen.getByRole("button", { name: /yes/i }));

    expect(onAnswer).toHaveBeenCalledWith("yes");
  });
});

