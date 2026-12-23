"use client"

import { useEffect, useState } from "react";
import FlipPage from "react-flip-page"; // or any viewer you use
import * as pdfjsLib from "pdfjs-dist";
import { getCookieClient } from "@/lib/cookieClient";
import Image from 'next/image' 

pdfjsLib.GlobalWorkerOptions.workerSrc =  "/pdf.worker.min.js";

interface PdfViewerProps {
    url: string;
}

export default function PdfViewer({ url }: PdfViewerProps) {
    const [pages, setPages] = useState<string[]>([]);

    useEffect(() => {
        const loadPdf = async () => {

            if (url == undefined)  {
                console.log("NULL URL");
                return;
            }
            const token = await getCookieClient();

        const loadingTask = pdfjsLib.getDocument({
               url,
              httpHeaders: {
                 Authorization: `Bearer ${token}`,
                 },
             });
            const pdf = await loadingTask.promise;

            const pageImages: string[] = [];

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const viewport = page.getViewport({ scale: 1.5 });

                const canvas = document.createElement("canvas");
                canvas.width = viewport.width;
                canvas.height = viewport.height;

                const context = canvas.getContext("2d");
                if (!context) continue;

                await page.render({ canvasContext: context, viewport }).promise;

                pageImages.push(canvas.toDataURL("image/png"));
            }

            setPages(pageImages);
        };

        loadPdf();
    }, [url]);

        return (
            <FlipPage  orientation="horizontal"  >
                {pages.map((img, idx) => (
                    <article key={idx}>
                        {/* <img src={img} alt={`Page ${idx + 1}`} /> */}

                        <Image
                            src={img} // base64 string from canvas
                            alt={`Page ${idx + 1}`}
                            width={800} // arbitrary size, necessary
                            height={1000}
                            unoptimized // ← required for base64
                            style={{ width: "100%", height: "auto", maxHeight: "90vh", objectFit: "contain" }}
                        />


                    </article>
                ))}
            </FlipPage>
        );
    
}
