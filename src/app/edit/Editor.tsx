"use client";

import type { Config, Data } from "@puckeditor/core";
import { PageEditor } from "@/site-editor/components/PageEditor";
import { editorConfig } from "@/lib/editor/config";

type Props = Omit<React.ComponentProps<typeof PageEditor>, "config"> & { data: Data };

/** Binds this site's blocks to the shared editor (the config holds functions, so it loads client-side). */
export default function Editor(props: Props) {
  return <PageEditor {...props} config={editorConfig as unknown as Config} />;
}
