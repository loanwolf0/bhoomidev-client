'use client';
import { useState, useRef, useEffect } from "react";
import Cropper from "react-cropper";
// import "cropperjs/dist/cropper.css"; // Cropper styles
import JSZip from "jszip"; // Import JSZip for ZIP extraction
import Tooltip from "../Tooltip";
import toasty from "@/utils/toasty.util";

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500MB

const FileUpload = ({ onChange, accept = "*", multiple = true, loader, cropHeight, cropWidth,
    minHeight,
    maxHeight,
    minWidth,
    maxWidth,
    sizeMessage = "",
    sizeLimitMessage = "",
    disabled = false,
    disabledMessage = "",
    cropRequired = false
}) => {
    const [files, setFiles] = useState([]);
    const [dragging, setDragging] = useState(false);
    const [imageSrc, setImageSrc] = useState(null);
    const [imageIndex, setImageIndex] = useState(null);
    const [loading, setLoading] = useState(false);
    const [hasZip, setHasZip] = useState(false);
    const fileInputRef = useRef(null);
    const cropperRef = useRef(null);

    // Process files: Check size, extract ZIP, and update state
    const processFiles = async (fileList) => {
        const validFiles = [];
        let containsZip = false;

        for (const [index, file] of fileList.entries()) {
            if (file.size > MAX_FILE_SIZE) {
                toasty.error(`File ${file.name} exceeds the 500MB limit.`);
                continue;
            }

            if (file.type === "application/zip") {
                containsZip = true;
            }
            if (cropRequired && file.type.startsWith("image/")) {
                setImageSrc(URL.createObjectURL(file));
                setImageIndex(index);
            }
            validFiles.push(file);
        }

        setFiles((prevFiles) => [...prevFiles, ...validFiles]);
        setHasZip(containsZip);
        onChange([...files, ...validFiles]); // Notify parent component
    };

    // Handle file selection
    const handleFileSelect = async (e) => {
        setLoading(true);

        const selectedFiles = Array.from(e.target.files);
        const validFiles = [];
        const validateFile = (file) => {
            return new Promise((resolve) => {
                const img = new Image();

                img.src = URL.createObjectURL(file);


                img.onload = () => {
                    // console.log(`width =${img.width} , height =${img.height}`)
                    // console.log("checkwidth =", minWidth, minHeight);

                    if ((minWidth && img.width < minWidth) || (minHeight && img.height < minHeight)) {
                        // toasty.error(`Image is too small.Image must be: ${minWidth}x${minHeight}px.`);
                        toasty.error(`Image is too small. Minimum required size: ${minWidth} x ${minHeight}px.`);

                    } else if ((maxWidth && img.width > maxWidth) || (maxHeight && img.height > maxHeight)) {
                        toasty.error(`Image is too large.Maximum required size: ${maxWidth} x ${maxHeight}px.`);
                    } else {
                        validFiles.push(file); // Only add valid files
                    }
                    resolve();
                };
            });
        };

        // Validate all selected files before processing
        await Promise.all(selectedFiles.map(validateFile));

        if (validFiles.length > 0) {
            await processFiles(validFiles);
        }

        setLoading(false);
    };



    // Handle drag-and-drop
    const handleDrop = async (e) => {
        if (multiple || files.length === 0) return
        e.preventDefault();
        setDragging(false);
        setLoading(true);
        const droppedFiles = Array.from(e.dataTransfer.files);
        await processFiles(droppedFiles);
        setLoading(false);
    };

    // Extract ZIP files
    const extractZip = async () => {
        setLoading(true);
        const zipFiles = files.filter(file => file.type === "application/zip");
        let extractedFiles = [];

        for (const zipFile of zipFiles) {
            try {
                const zip = await JSZip.loadAsync(zipFile);
                for (const fileName in zip.files) {
                    const file = zip.files[fileName];
                    if (!file.dir) {
                        const fileData = await file.async("blob");
                        extractedFiles.push(new File([fileData], fileName, { type: getFileType(fileName) }));
                    }
                }
            } catch (error) {

                toasty.error("Failed to extract ZIP file.");
            }
        }

        const updatedFiles = [...files.filter(f => f.type !== "application/zip"), ...extractedFiles];
        setFiles(updatedFiles);
        setHasZip(false);
        setLoading(false);
        onChange(updatedFiles);
    };

    // Get MIME type for extracted files
    const getFileType = (fileName) => {
        const extension = fileName.split(".").pop().toLowerCase();
        const mimeTypes = {
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            png: "image/png",
            gif: "image/gif",
            mp4: "video/mp4",
            pdf: "application/pdf",
        };
        return mimeTypes[extension] || "application/octet-stream";
    };

    // Handle cropping image
    const handleImageCrop = () => {
        const cropper = cropperRef.current?.cropper;
        if (cropper && imageIndex !== null) {
            const croppedImage = cropper.getCroppedCanvas().toDataURL("image/jpeg");

            fetch(croppedImage)
                .then(res => res.blob())
                .then(blob => {
                    const croppedFile = new File([blob], "cropped.jpg", { type: "image/jpeg" });

                    setFiles((prevFiles) => {
                        const updatedFiles = [...prevFiles];
                        updatedFiles[imageIndex] = croppedFile;
                        return updatedFiles;
                    });

                    setImageSrc(null);
                    setImageIndex(null);
                });
        }
    };

    // Remove file
    const handleRemoveFile = (index) => {
        console.log("removeing..");
        
        setFiles((prevFiles) => {
            const updatedFiles = prevFiles.filter((_, i) => i !== index);
            // setHasZip(updatedFiles.some(f => f.type === "application/zip"));
            return updatedFiles;
        });
    };

    // Use useEffect to trigger onChange when `files` updates
    useEffect(() => {
        onChange(files);
    }, [files]);

    // Render file list
    const renderFileList = () => (
        <div className="card card-body p-0">
            {files.map((file, index) => (
                <div className="position-relative p-3 mb-2 sc-img-section" key={file.name + file.size}>
                    <div className="d-flex align-items-center justify-content-between border-bottom-gray pb-2 gap-8 mb-3">
                        <p className="font-size-14">{file.name}</p>
                        <div className="d-flex align-items-center gap-8">
                            {/* {file.type.startsWith("image/") && (
                                <Tooltip message="Crop" position="bottom">
                                    <button className="su-btn-sm su-btn--primary px-2" type="button" onClick={() => { setImageSrc(URL.createObjectURL(file)); setImageIndex(index); }}><i className="ri-crop-line"></i></button>
                                </Tooltip>
                            )} */}
                            {/* <Tooltip message="Remove" position="bottom"> */}
                                <button className="ri-close-fill sc-btn-sm sc-btn--secondary px-2 font-size-16" onClick={() => handleRemoveFile(index)}></button>
                            {/* </Tooltip> */}
                        </div>
                    </div>
                    {file.type.startsWith("image/") && (
                        <>
                            {/* <Tooltip message="Crop" position="bottom">
                        <button className="su-btn-sm su-btn--primary" type="button" onClick={() => { setImageSrc(URL.createObjectURL(file)); setImageIndex(index); }}><i class="ri-crop-line"></i></button>
                        </Tooltip> */}
                            <div className="sc-upload-file">
                                <img className="w-50 radius-8 cursor-pointer" src={URL.createObjectURL(file)} alt={file.name} />
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );

    return (
        <div>
            <div>
                {(multiple || files.length === 0) &&
                    <div className={`file-uploader d-flex align-items-center justify-content-center mb-2 ${dragging ? "dragging" : ""}`} onDrop={handleDrop} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)}>
                        <input className="d-none" ref={fileInputRef} type="file" disabled={disabled} multiple={multiple} accept={accept} onChange={handleFileSelect} />
                        {!loading && (
                            <div className="d-flex flex-column align-items-center ">
                                <i className="ri-upload-cloud-2-line"></i>
                                {(multiple || files.length === 0) &&
                                    <button className={`${disabled ? "disabled" : ""}sc-btn-sm sc-btn--primary justify-content-center w-100 font-size-16 mb-2`} type="button" onClick={() => { disabled && toasty.error(disabledMessage); fileInputRef.current?.click() }}>Select Files</button>
                                }
                                {(multiple || files.length === 0) && (dragging ? <p>Drop files here...</p> : <p>Drag & drop files here</p>)}
                                {(multiple || files.length === 0) && <div> <div>{sizeMessage}</div> <div>{sizeLimitMessage}</div> </div>}
                            </div>
                        )}
                    </div>}
                {loading ? <p className="font-size-16">Processing files...</p> : renderFileList()}
                {imageSrc && (
                    <div className="crop-section d-flex align-items-center justify-content-center flex-column">
                        {/* <Cropper
                            className="su-cropper"
                            src={imageSrc}
                            ref={cropperRef}
                            guides={false}
                        /> */}

                        <Cropper
                            className="su-cropper"
                            src={imageSrc}
                            ref={cropperRef}
                            guides={false}
                            viewMode={1} // Prevents the crop box from exceeding the canvas
                            aspectRatio={cropWidth && cropHeight ? cropWidth / cropHeight : undefined}
                            autoCropArea={1} // Ensures the crop area takes full space
                            cropBoxResizable={!(cropWidth && cropHeight)} // Prevents resizing crop box manually
                        />


                        <div className="d-flex mt-2 gap-8">
                            <button type="button" className="sc-btn-sm sc-btn--primary font-size-14" onClick={handleImageCrop} >Crop Image</button>
                            {!cropRequired && <button type="button" className="sc-btn-sm border-gray text-white" onClick={() => setImageSrc(null)}> Cancel</button>}
                        </div>
                    </div>
                )}
            </div>

            {hasZip && !loader && (
                <button className="sc-btn-sm sc-btn--primary" onClick={extractZip} disabled={loading}>
                    {loading ? "Extracting..." : "Extract Zip"}
                </button>
            )}
        </div>
    );
};

export default FileUpload;
