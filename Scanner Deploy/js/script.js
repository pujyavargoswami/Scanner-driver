// File data with descriptions and custom icons
const files = [
    {
        url: "./Scanner_files/canon/Canon Full Setup.zip",
        icon: "./images/canon.png",
        description: "Get everything you need to set up your Canon CR120.UV scanner in one convenient download. This all-in-one setup package includes the official drivers, scanning utilities, and a detailed step-by-step installation guide—ensuring a smooth, hassle-free installation process from start to finish."
    },
    {
        url: "./Scanner_files/LS150.UV/LS150 Full Setup.zip",
        icon: "./images/ls150.png",
        description: "Get everything you need to set up your CTS Electronics LS150.UV scanner in one convenient download. This all-in-one setup package includes the official drivers, scanning utilities, and a detailed step-by-step installation guide—ensuring a smooth, hassle-free installation process from start to finish."
    },
    {
        url: "./Scanner_files/Panini_Lipi/Panini Full Setup.zip",
        icon: "./images/panini.png",
        description: "Get everything you need to set up your Lipi Panini scanner in one convenient download. This all-in-one setup package includes the official drivers, scanning utilities, and a detailed step-by-step installation guide—ensuring a smooth, hassle-free installation process from start to finish."
    },
    {
        url: "./Scanner_files/TS-240/TS240 Full Setup.zip",
        icon: "./images/ts240.png",
        description: "Get everything you need to set up your Digital Check TS-240 scanner in one convenient download. This all-in-one setup package includes the official drivers, scanning utilities, and a detailed step-by-step installation guide—ensuring a smooth, hassle-free installation process from start to finish."
    },
    {
        url: "./Scanner_files/Common Files.zip",
        icon: "./images/common.png",
        description: "Shared components and utilities required by multiple scanner applications. Includes runtime libraries, framework components, and common image processing modules. Essential for all scanner software to function correctly."
    },
    {
        url: "./Scanner_files/CTS Scanner Installation Manual.pdf",
        icon: "./images/pdf.png",
        description: "Comprehensive installation and setup guide for CTS scanner systems. Includes step-by-step instructions, troubleshooting tips, and technical specifications. Covers hardware installation, software configuration."
    }
];

// Function to format file size
function formatSize(bytes) {
    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(2) + " KB";
    }
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

// Function to get file type from extension
function getFileType(extension) {
    const types = {
        'zip': 'Archive',
        'pdf': 'PDF Document',
        'exe': 'Application',
        'msi': 'Installer',
        'dmg': 'Disk Image',
        'rar': 'Compressed'
    };
    return types[extension.toLowerCase()] || extension.toUpperCase() + ' File';
}

// Function to create file cards
async function createCards() {
    const container = document.getElementById("fileContainer");
    const gradients = [
        'card-gradient-1', 'card-gradient-2', 'card-gradient-3',
        'card-gradient-4', 'card-gradient-5', 'card-gradient-6',
        'card-gradient-7', 'card-gradient-8'
    ];

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        try {
            // Get filename from URL
            const filename = file.url.split("/").pop();
            const extension = filename.split(".").pop();

            // HEAD request to get size
            const response = await fetch(file.url, { method: "HEAD" });
            let size = "Unknown";

            if (response.ok && response.headers.has("content-length")) {
                const bytes = parseInt(response.headers.get("content-length"));
                size = formatSize(bytes);
            }

            // Build card
            const card = document.createElement("div");
            card.className = `card ${gradients[i % gradients.length]}`;

            // Card header with icon and filename
            const cardHeader = document.createElement("div");
            cardHeader.className = "card-header";

            const cardIcon = document.createElement("div");
            cardIcon.className = "card-icon";
            cardIcon.innerHTML = `<img src="${file.icon}" alt="Scanner Icon">`;

            const filenameContainer = document.createElement("div");

            const filenameDiv = document.createElement("div");
            filenameDiv.className = "filename";
            filenameDiv.textContent = filename;

            const fileMeta = document.createElement("div");
            fileMeta.className = "file-meta";

            const fileType = document.createElement("span");
            fileType.className = "file-type";
            fileType.textContent = getFileType(extension);

            fileMeta.appendChild(fileType);
            filenameContainer.appendChild(filenameDiv);
            filenameContainer.appendChild(fileMeta);

            cardHeader.appendChild(cardIcon);
            cardHeader.appendChild(filenameContainer);

            // Info button
            const infoBtn = document.createElement("button");
            infoBtn.className = "info-btn";
            infoBtn.innerHTML = '<i class="fas fa-info"></i>';
            infoBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                showModal(file, filename, extension, size);
            });

            // Card footer with download link and size
            const cardFooter = document.createElement("div");
            cardFooter.className = "card-footer";

            const link = document.createElement("a");
            link.className = "link";
            link.href = file.url;
            link.setAttribute("download", "");
            link.innerHTML = '<i class="fas fa-download"></i> Download';

            const sizeDiv = document.createElement("div");
            sizeDiv.className = "filesize";
            sizeDiv.innerHTML = `<i class="fas fa-hdd"></i> ${size}`;

            cardFooter.appendChild(link);
            cardFooter.appendChild(sizeDiv);

            // Assemble the card
            card.appendChild(infoBtn);
            card.appendChild(cardHeader);
            card.appendChild(cardFooter);

            container.appendChild(card);

        } catch (err) {
            console.error("Error fetching file:", file.url, err);
        }
    }
}

// Modal functions
function showModal(file, filename, extension, size) {
    const modal = document.getElementById("infoModal");
    const modalIcon = document.getElementById("modalIcon");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalType = document.getElementById("modalType");
    const modalSize = document.getElementById("modalSize");

    // Set modal content
    modalIcon.innerHTML = `<img src="${file.icon}" alt="Scanner Icon">`;
    modalTitle.textContent = filename;
    modalDescription.textContent = file.description;
    modalType.textContent = getFileType(extension);
    modalSize.textContent = size;

    // Show modal
    modal.style.display = "block";

    // Close modal when clicking outside content
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modal = document.getElementById("infoModal");
    modal.style.display = "none";
}

// Theme toggle functionality
document.getElementById("themeToggle").addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const icon = this.querySelector("i");

    if (document.body.classList.contains("light-theme")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
});

// Close modal button
document.getElementById("closeModal").addEventListener("click", closeModal);

// Initialize the cards
createCards();